
import { useEffect, useRef } from 'react'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import AboutHero from '../components/about/AboutHero'
import OurStory from '../components/about/OurStory'
import MissionVision from '../components/about/MissionVision'
import CommunityValues from '../components/about/CommunityValues'
import TeamSection from '../components/about/TeamSection'
import AboutJoin from '../components/about/AboutJoin'
import SEO from '../components/seo/SEO'
gsap.registerPlugin(ScrollTrigger)

function About() {
  const pageRef = useRef(null)

  useEffect(() => {
    

    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.utils.toArray('.about-fade').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: element,
              start: 'top 95%',
              once: true,
            },
          }
        )
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef}>
      <SEO
        title="About Us"
        description="Learn about Deaf Community, our mission, vision, community values and the people connecting Deaf communities across the world."
        path="/about"
        image="/images/about-community.webp"
      />

      <AboutHero />
      <OurStory />
      <MissionVision />
      <CommunityValues />
      <TeamSection />
      <AboutJoin />
    </div>
  )
}

export default About

