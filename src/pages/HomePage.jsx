import { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import EngineeringAdvantage from '../components/EngineeringAdvantage'
import Disciplines from '../components/Disciplines'
import CaseStudy from '../components/CaseStudy'
import AuditForm from '../components/AuditForm'
import JsonLd from '../components/JsonLd'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import { updatePageMetadata, pageMetadata } from '../utils/seo'

export default function HomePage() {
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    updatePageMetadata(pageMetadata.home.title, pageMetadata.home.description)
  }, [])

  const scrollToForm = () => {
    setShowForm(true)
    setTimeout(() => {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <>
      <JsonLd />
      <main>
        <Hero onAuditClick={scrollToForm} />
        <EngineeringAdvantage />
        <Disciplines />
        <CaseStudy />
        <AuditForm id="audit-form" />
      </main>
      <FloatingWhatsApp />
    </>
  )
}
