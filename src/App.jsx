import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import EducationSection from './components/sections/EducationSection'
import ExperienceSection from './components/sections/ExperienceSection'
import HeroSection from './components/sections/HeroSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import AmbientBackground from './components/ui/AmbientBackground'
import ProjectModal from './components/ui/ProjectModal'
import Toast from './components/ui/Toast'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((nextToast) => {
    setToast(nextToast)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3800)
    return () => clearTimeout(timer)
  }, [toast])

  const handleResumeDownload = () => {
    showToast({
      type: 'success',
      title: 'Downloading Resume',
      message: 'Dhanush_TM_Resume.pdf download started.',
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <AmbientBackground />
        <Navbar onResumeDownload={handleResumeDownload} />

        <main>
          <HeroSection onResumeDownload={handleResumeDownload} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <EducationSection />
          <ExperienceSection />
          <ContactSection onNotify={showToast} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  )
}
