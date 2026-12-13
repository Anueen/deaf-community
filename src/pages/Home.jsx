
import SEO from '../components/seo/SEO'
import StructuredData from '../components/seo/StructuredData'

import HeroSection from '../components/home/HeroSection'
import LanguageSection from '../components/home/LanguageSection'
import AboutSection from '../components/home/AboutSection'
import CommunitySection from '../components/home/CommunitySection'
import BlogSection from '../components/home/BlogSection'
import JoinSection from '../components/home/JoinSection'

function Home() {
  return (
    <>
      <SEO
        description="Discover sign languages, celebrate Deaf culture and connect with a global Deaf community. Explore ASL, ISL, FSL, JSL and more."
        path="/"
      />

      <StructuredData />
      <HeroSection />
      <LanguageSection />
      <AboutSection />
      <CommunitySection />
      <BlogSection />
      <JoinSection />
    </>
  )
}

export default Home

