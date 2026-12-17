import fs from 'node:fs'
import path from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'

const MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
}

/**
 * Serves the locally downloaded practice PDFs under `<base>__pdf/` during `vite dev`
 * and `vite preview` only. Nothing is copied into the production build, so the
 * GitHub Pages site never contains (or links to) the copyrighted files.
 */
export function localPdf(pdfRoot: string | undefined): Plugin {
  const root = pdfRoot ? path.resolve(pdfRoot) : undefined
  const available = !!root && fs.existsSync(root)

  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = req.url ?? ''
    const match = /^(?:\/[^/]+)?\/__pdf\/(.*)$/.exec(url.split('?')[0])
    if (!match) return next()

    if (match[1] === '__health') {
      res.statusCode = available ? 200 : 404
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: available }))
      return
    }
    if (!available || !root) {
      res.statusCode = 404
      res.end('PDF_ROOT tidak diatur atau tidak ditemukan')
      return
    }

    let rel: string
    try {
      rel = decodeURIComponent(match[1])
    } catch {
      res.statusCode = 400
      res.end('Bad request')
      return
    }
    const file = path.resolve(root, rel)
    // Refuse anything that escapes the configured root (path traversal).
    if (file !== root && !file.startsWith(root + path.sep)) {
      res.statusCode = 403
      res.end('Forbidden')
      return
    }
    fs.stat(file, (err, stat) => {
      if (err || !stat.isFile()) {
        res.statusCode = 404
        res.end('File tidak ditemukan')
        return
      }
      res.statusCode = 200
      res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
      res.setHeader('Content-Length', String(stat.size))
      res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(path.basename(file))}`)
      fs.createReadStream(file).pipe(res)
    })
  }

  return {
    name: 'local-pdf',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}
