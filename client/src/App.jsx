import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ThemeProvider } from './context/ThemeProvider'
import { MODULE_PREVIEW_CONFIG } from './data/content'
import { HomePage } from './pages/HomePage'
import { ModulePreviewPage } from './pages/ModulePreviewPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/sorting"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.sorting} />}
              />
              <Route
                path="/searching"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.searching} />}
              />
              <Route
                path="/data-structures"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.dataStructures} />}
              />
              <Route
                path="/graphs"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.graphs} />}
              />
              <Route
                path="/lessons"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.lessons} />}
              />
              <Route
                path="/practice"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.practice} />}
              />
              <Route
                path="/dashboard"
                element={<ModulePreviewPage config={MODULE_PREVIEW_CONFIG.dashboard} />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  )
}

export default App
