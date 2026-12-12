/**
 * SEO utility to update document title and meta description
 */
export const pageMetadata = {
  home: {
    title: 'Digitech Search Labs - Advanced SEO Solutions for Medical Clinics & Digital Archives',
    description: 'Specialized SEO services for medical clinics, Google Maps ranking, digital archives, and generative search engine optimization.',
    keywords: 'SEO, medical clinic SEO, Google Maps ranking, digital archive optimization, generative search',
  },
  medicalClinicSEO: {
    title: 'Medical Clinic SEO Services | Digitech Search Labs',
    description: 'Expert SEO strategies for healthcare providers. Increase patient visibility, local search rankings, and online presence for medical clinics.',
    keywords: 'medical clinic SEO, healthcare SEO, patient acquisition, local medical search, clinic visibility',
  },
  googleMaps3Pack: {
    title: 'Google Maps 3-Pack SEO | Local Business Ranking Services',
    description: 'Dominate local search with our Google Maps 3-Pack optimization. Get your business ranked in the Google Local Pack.',
    keywords: 'Google Maps ranking, local pack SEO, local business visibility, Google Business Profile',
  },
  archiveDigitization: {
    title: 'Archive Digitization & Digital Repository SEO | Digitech Search Labs',
    description: 'Optimize digital archives for search discovery. Make historical content and scholarly articles discoverable through semantic search.',
    keywords: 'archive digitization, digital repository, scholarly indexing, full-text search, archival SEO',
  },
  generativeEngine: {
    title: 'Generative Search Engine Optimization (GenSEO) | Digitech Search Labs',
    description: 'Optimize your content for AI-powered search engines and generative AI models. Ensure visibility across ChatGPT, Perplexity, and emerging search platforms.',
    keywords: 'generative search, AI search optimization, LLM optimization, ChatGPT visibility, Perplexity ranking',
  },
  guptaCase: {
    title: 'Case Study: Gupta Computerised Homeopathic Clinic SEO Success',
    description: 'How Digitech Search Labs helped Gupta Clinic achieve top search visibility for specialized homeopathic services in Mumbai.',
    keywords: 'homeopathic clinic SEO, Gupta Clinic case study, medical practice marketing, local healthcare SEO',
  },
  worldFocusCase: {
    title: 'Case Study: World Focus Archive - Semantic Search & Scholarly Discovery',
    description: 'Transforming a 100,000+ article historical archive into a discoverable knowledge platform through advanced SEO and semantic indexing.',
    keywords: 'archive SEO, scholarly discovery, digital repository, full-text search, knowledge platform',
  },
  about: {
    title: 'About Digitech Search Labs | Advanced SEO & Search Infrastructure',
    description: 'Founded in 2026, Digitech Search Labs specializes in advanced SEO, semantic search, and making digital content discoverable across search engines.',
    keywords: 'Digitech Search Labs, SEO agency, search infrastructure, digital discovery, semantic search',
  },
};

export const updatePageMeta = (pageKey) => {
  const meta = pageMetadata[pageKey];
  if (!meta) return;

  document.title = meta.title;
  updateMetaTag('description', meta.description);
  updateMetaTag('keywords', meta.keywords);
  updateMetaTag('og:title', meta.title);
  updateMetaTag('og:description', meta.description);
};

const updateMetaTag = (name, content) => {
  let element = document.querySelector(`meta[name="${name}"]`) || 
                document.querySelector(`meta[property="${name}"]`);
  
  if (element) {
    element.setAttribute('content', content);
  } else {
    element = document.createElement('meta');
    if (name.startsWith('og:')) {
      element.setAttribute('property', name);
    } else {
      element.setAttribute('name', name);
    }
    element.setAttribute('content', content);
    document.head.appendChild(element);
  }
};
