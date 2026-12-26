import CommunityProvider from './context/CommunityProvider'
import EventDetails from './pages/EventDetails'
import Events from './pages/Events'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SkipLink from './components/accessibility/SkipLink'

import Home from './pages/Home'
import Explore from './pages/Explore'
import LanguageDetails from './pages/LanguageDetails'
import Blog from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  return (
    <CommunityProvider>
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <ScrollToTop />
      <Header />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/explore/:slug" element={<LanguageDetails />} />
          <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetails />} />
            <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div></CommunityProvider>
  )
}

export default App


