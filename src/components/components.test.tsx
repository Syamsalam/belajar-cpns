// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { WorkedExampleCard } from './WorkedExample'
import { QuestionView } from './QuestionView'
import type { Question } from '../lib/types'

const mcq: Question = {
  id: 'ex-1',
  subtes: 'twk',
  topic: 'integritas',
  stem: 'Seorang warga menitipkan amplop setelah urusannya selesai. Sikap yang paling tepat adalah ...',
  options: ['Menerima lalu menyumbangkan', 'Menyimpan dulu', 'Membagi dengan rekan', 'Menolak dan melaporkan sesuai aturan', 'Membiarkan di meja'],
  answer: 3,
  explanation: [],
  steps: [
    { text: 'Nilai yang diuji: integritas.', trickId: 'twk-strategi:kalimat-tanya' },
    { text: 'Coret A, C, dan E karena menerima atau membiarkan.', eliminate: [0, 2, 4] },
    { text: 'Jawabannya D.', answer: 3 },
  ],
  trickIds: [],
  source: 'bank',
}

describe('WorkedExampleCard', () => {
  it('coba jawab → penerapan bertahap → kunci terbuka di langkah terakhir', async () => {
    const user = userEvent.setup()
    const onDone = vi.fn()
    render(
      <MemoryRouter>
        <WorkedExampleCard index={0} title="Gratifikasi" q={mcq} takeaway="Tolak dan laporkan." onDone={onDone} />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('radio', { name: /Menyimpan dulu/ }))
    expect(screen.getByText(/Jawabanmu: B/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Lihat penerapan/ }))
    expect(screen.getByText('Nilai yang diuji: integritas.')).toBeInTheDocument()
    expect(screen.getByText('Langkah 1 dari 3')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Langkah berikutnya/ }))
    expect(screen.getByText('Dicoret: A, C, E')).toBeInTheDocument()
    expect(onDone).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: /Langkah berikutnya/ }))
    expect(onDone).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/jawaban yang tepat D/)).toBeInTheDocument()
    expect(screen.getByText(/Tolak dan laporkan/)).toBeInTheDocument()
    // Options are locked once the walkthrough has started.
    expect(screen.getByRole('radio', { name: /Menolak dan melaporkan/ })).toBeDisabled()
  })
})

describe('QuestionView TKP', () => {
  it('menampilkan skor setiap opsi dan alasannya saat dibuka', () => {
    const tkp: Question = {
      id: 't1',
      subtes: 'tkp',
      topic: 'pelayanan-publik',
      stem: 'Warga datang lima menit sebelum loket tutup.',
      options: ['Menolak', 'Melayani sesuai prosedur', 'Menyuruh datang besok', 'Melayani lalu mencatat', 'Mengalihkan ke rekan'],
      scores: [1, 4, 2, 5, 3],
      optionNotes: ['menghindar', 'baik', 'menunda', 'tuntas', 'melempar'],
      explanation: [],
      trickIds: [],
      source: 'bank',
    }
    render(<QuestionView q={tkp} selected={1} reveal showNotes />)
    expect(screen.getByLabelText('skor 5')).toBeInTheDocument()
    expect(screen.getByText('tuntas')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Melayani sesuai prosedur/ })).toHaveAttribute('aria-checked', 'true')
  })
})
