import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function MedicalClinicSEO() {
  useEffect(() => {
    updatePageMetadata('medicalClinicSEO')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Medical Clinic SEO Services</h1>
      <p className="text-xl text-slate-700 mb-12">
        Increase patient visibility and local search rankings for healthcare providers with our specialized medical SEO strategies.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
        <p className="text-slate-700 mb-4">
          Healthcare providers face unique challenges in search visibility. Patients search with high intent ("clinic near me", "best homeopath in Mumbai"), but competition is fierce. Moreover, medical content requires accuracy, adherence to E-E-A-T guidelines, and specialized optimization.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Local Search Optimization</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Google Business Profile optimization</li>
              <li>• Local citation building</li>
              <li>• Service area mapping</li>
              <li>• Review management</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Medical Content Strategy</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• E-E-A-T focused content</li>
              <li>• Condition and treatment pages</li>
              <li>• Physician bios and credentials</li>
              <li>• Patient education content</li>
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Technical SEO</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Schema.org markup (MedicalBusiness, Doctor)</li>
              <li>• Site speed optimization</li>
              <li>• Mobile-first indexing</li>
              <li>• Structured data for services</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Patient Journey</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Awareness stage content</li>
              <li>• Decision stage optimization</li>
              <li>• Appointment booking UX</li>
              <li>• Conversion tracking</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Success Metrics</h2>
        <ul className="text-slate-700 space-y-3 text-lg">
          <li>✓ Increased clinic visibility in local search results</li>
          <li>✓ Higher rankings for health-related keywords</li>
          <li>✓ More patient inquiries and appointment requests</li>
          <li>✓ Improved online reputation and review ratings</li>
          <li>✓ Better conversion rates from organic traffic</li>
        </ul>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Ready to Attract More Patients?</h2>
        <p className="text-slate-700 mb-6">
          Contact us to discuss how our Medical Clinic SEO services can help your practice grow.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Medical%20Clinic%20SEO%20Inquiry"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Schedule Consultation
        </a>
      </section>
    </main>
  )
}
