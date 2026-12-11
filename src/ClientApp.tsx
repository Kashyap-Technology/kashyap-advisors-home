import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const home = () => import('./app/page.jsx')
const country = () => import('./components/CountryDetail.jsx')

export async function createClientApp(path: string) {
  const isCountry = path.startsWith('/country/')
  const Home = isCountry ? lazy(home) : (await home()).default
  const Country = isCountry ? (await country()).default : lazy(country)
  return function ClientApp() {
    return <>
      <Toaster position="top-right" reverseOrder={false} />
      <Suspense fallback={<div role="status">Loading page…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:country" element={<Country />} />
        </Routes>
      </Suspense>
    </>
  }
}
