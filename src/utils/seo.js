/**
 * SEO utility to update document title and meta description
 */
export function updatePageMetadata(title, description) {
  document.title = title
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription) {
    metaDescription.setAttribute('content', description)
  } else {
    const meta = document.createElement('meta')
    meta.name = 'description'
    meta.content = description
    document.head.appendChild(meta)
  }
  window.scrollTo(0, 0)
}

export const pageMetadata = {
  home: {
    title: 'Digitech Search Labs | SEO, 3-Pack, Archive Digitization & AI Visibility',
    description: 'Ultra-specialized SEO agency for medical clinics, local 3-Pack, archive digitization, and generative AI visibility. Serving Delhi-NCR since 1997.',
  },
  medicalClinicSEO: {
    title: 'Medical Clinic SEO & Google Maps 3-Pack | Digitech Search Labs',
    description: 'Dominate Google Maps for doctors and clinics. Medical Business schema, sub-second mobile speed, WhatsApp patient inquiries, and local SEO excellence.',
  },
  googleMaps3PackSEO: {
    title: 'Google Maps 3-Pack SEO | Local Catchment Radius Expansion | Delhi-NCR',
    description: 'Expand your local catchment radius across Delhi-NCR. Citation cleanup, NAP consistency, review attribution, and Maps dominance for service businesses.',
  },
  archiveDigitizationSEO: {
    title: 'Archive Digitization & Publishing SEO | Scholarly Article Indexing',
    description: 'Transform decades of legacy archives into searchable, bilingual (Hindi & English) platforms. Institutional, journal, and archive digitization with granular article access.',
  },
  generativeEngineOptimization: {
    title: 'Generative Engine Optimization (GEO) | ChatGPT, Perplexity, Google AI',
    description: 'Get recommended by ChatGPT, Perplexity, and Google AI Overviews. AI Search Optimization for brands and clinics seeking AI-powered visibility.',
  },
  guptaClinicCaseStudy: {
    title: 'Gupta Computerised Homeopathic and Skin Clinic | 3-Pack Dominance Case Study',
    description: 'How Gupta Computerised Homeopathic and Skin Clinic achieved 3-Pack dominance in Shakarpur (East Delhi) & Vaishali (Ghaziabad) with zero-error Medical Business schema and 93+ Core Web Vitals.',
  },
  worldFocusCaseStudy: {
    title: 'World Focus Archive Modernization | Bilingual Scholarly Publishing',
    description: 'Digital transformation of World Focus (1980–2006 archives). Multi-decade indexing by author and issue, bilingual Hindi/English architecture, and structured ScholarlyArticle metadata for research discoverability.',
  },
  about: {
    title: 'About Digitech Search Labs | 24+ Years of SEO & Infrastructure',
    description: 'Founded by Shailendra Gupta in Shakarpur, Delhi (Est. 1997). Building on enterprise IT infrastructure expertise to deliver search and AI visibility engineering.',
  },
}
