import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Spinner } from './components/ui'
import HomePage from './pages/HomePage'

const StrategiPage = lazy(() => import('./pages/StrategiPage'))
const BelajarPage = lazy(() => import('./pages/BelajarPage'))
const SubtesPage = lazy(() => import('./pages/SubtesPage'))
const ModulePage = lazy(() => import('./pages/ModulePage'))
const TryoutSetupPage = lazy(() => import('./pages/TryoutSetupPage'))
const TryoutSessionPage = lazy(() => import('./pages/TryoutSessionPage'))
const ResultPage = lazy(() => import('./pages/ResultPage'))
const HistoryPage = lazy(() => import('./pages/HistoryPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/tryout/sesi"
          element={
            <Suspense fallback={<Spinner label="Menyiapkan tryout…" />}>
              <TryoutSessionPage />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="strategi" element={<StrategiPage />} />
          <Route path="belajar" element={<BelajarPage />} />
          <Route path="belajar/:subtes" element={<SubtesPage />} />
          <Route path="belajar/:subtes/:moduleId" element={<ModulePage />} />
          <Route path="tryout" element={<TryoutSetupPage />} />
          <Route path="hasil/:id" element={<ResultPage />} />
          <Route path="riwayat" element={<HistoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
