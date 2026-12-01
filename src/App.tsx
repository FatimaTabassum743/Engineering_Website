import { lazy, Suspense } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { SiteLayout } from "./components/layout/SiteLayout"

const HomePage = lazy(() => import("./pages/HomePage"))
const ServicePage = lazy(() => import("./pages/ServicePage"))
const SolutionsPage = lazy(() => import("./pages/SolutionsPage"))
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"))
const AboutPage = lazy(() => import("./pages/AboutPage"))
const AmcPage = lazy(() => import("./pages/AmcPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))

function RouteLoader() {
  return <div className="min-h-[60vh] bg-ivory" aria-label="Loading" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="solutions" element={<SolutionsPage />} />
            <Route path="solutions/:slug" element={<ServicePage />} />
            <Route path="mep" element={<ServicePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectsPage />} />
            <Route path="amc" element={<AmcPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
