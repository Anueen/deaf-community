import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Explore from './pages/Explore'
import Blog from './pages/Blog'
import About from './pages/About'
import NotFound from './pages/NotFound'
import LanguageDetails from './pages/LanguageDetails'
import BlogDetails from './pages/BlogDetails'
function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />

          <Route
            path="/explore/:slug"
            element={<LanguageDetails />}
          />
          <Route path="/blog" element={<Blog />} />

          <Route
            path="/blog/:slug"
            element={<BlogDetails />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />

        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App