import { Link } from 'react-router'
import { Card } from '../components/ui'

export default function NotFoundPage() {
  return (
    <Card className="mx-auto max-w-lg p-8 text-center">
      <p className="text-5xl font-extrabold text-slate-300">404</p>
      <h1 className="mt-2 text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Mungkin tautannya salah atau halamannya sudah dipindah.</p>
      <Link to="/" className="mt-4 inline-block rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
        Kembali ke beranda
      </Link>
    </Card>
  )
}
