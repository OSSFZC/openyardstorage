// Schema from the On-Page SEO sheet (version 2, "Schema" tab), copied exactly as given:
// Organization (About > Our Story), FAQPage (3 pages) and BlogPosting (2 posts).
// The FAQ questions and answers are the ones shown on each page (Google requires that).
// scripts/prerender.js puts each one in that page's initial HTML.

export const sheetSchemas = {
  "/about/our-story": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.openyardstorage.com/about/our-story#organization",
    "name": "OSS Energy Logistics",
    "alternateName": "OSS FZC",
    "url": "https://www.openyardstorage.com/about/our-story",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.openyardstorage.com/logos/oss-logo.png"
    },
    "description": "OSS Energy Logistics provides comprehensive logistics, storage and supply chain solutions, including open yard storage, warehousing, freight forwarding, cargo handling and transportation services. The company supports businesses with reliable logistics solutions for their operational and storage requirements.",
    "email": "sales@oss-me.com",
    "telephone": "+971509322335",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Sharjah",
      "addressRegion": "Sharjah",
      "addressCountry": "AE"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Sales and General Enquiries",
      "telephone": "+971509322335",
      "email": "sales@oss-me.com",
      "availableLanguage": [
        "English"
      ]
    },
    "sameAs": [
      "https://www.facebook.com/ossfzchamriyah/",
      "https://www.linkedin.com/company/oss-fzc/"
    ]
  },
  "/services/medical-equipment-healthcare-storage": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "url": "https://www.openyardstorage.com/services/medical-equipment-healthcare-storage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do your storage solutions benefit medical facilities?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our storage solutions maximize space and improve workflow, ensuring increased accessibility for medical equipment and supplies."
        }
      },
      {
        "@type": "Question",
        "name": "Is your storage equipment customizable?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide bespoke, customizable solutions tailored to specific spatial constraints and operational workflows."
        }
      },
      {
        "@type": "Question",
        "name": "Are your solutions compliant with healthcare regulations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. All storage solutions adhere strictly to healthcare industry regulations."
        }
      },
      {
        "@type": "Question",
        "name": "Can your solutions help reduce operational costs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, optimizing space and efficiency contributes significantly to operational cost reduction."
        }
      },
      {
        "@type": "Question",
        "name": "How does OSS FZC ensure quality?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We use high-grade materials and advanced design technology backed by strict quality assessments."
        }
      },
      {
        "@type": "Question",
        "name": "What types of medical equipment can be accommodated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "From large diagnostic machines to smaller instruments, our systems suit varied equipment sizes."
        }
      },
      {
        "@type": "Question",
        "name": "Will systems integrate with existing infrastructure?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, solutions are designed for seamless integration into your facility."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer installation services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our skilled technicians provide full installation services."
        }
      },
      {
        "@type": "Question",
        "name": "What after-sales support is provided?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer maintenance services and professional advice for continued efficiency."
        }
      },
      {
        "@type": "Question",
        "name": "How long does implementation take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Implementation time depends on project complexity, but we ensure minimal disruption."
        }
      }
    ]
  },
  "/locations/storage-facility-in-abu-dhabi": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "url": "https://www.openyardstorage.com/locations/storage-facility-in-abu-dhabi",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What types of items can be stored in your Abu Dhabi storage facility?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Businesses commonly store construction materials, heavy equipment, containers, machinery, and project inventory."
        }
      },
      {
        "@type": "Question",
        "name": "Is your storage facility suitable for construction projects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Construction companies use our facility to store machinery, materials, and equipment."
        }
      },
      {
        "@type": "Question",
        "name": "How secure is your storage facility?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our facilities include monitored access and security protocols to protect stored assets."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer short-term storage options?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Both short-term and long-term storage options are available."
        }
      },
      {
        "@type": "Question",
        "name": "Can you store shipping containers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We support container storage for logistics and cargo operations."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide logistics support with storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We offer cargo handling and yard management services."
        }
      },
      {
        "@type": "Question",
        "name": "Which industries use open yard storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Construction, oil and gas, logistics, manufacturing, and marine industries commonly use OSS."
        }
      },
      {
        "@type": "Question",
        "name": "How does yard storage improve operational efficiency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Organized storage improves accessibility and reduces delays in logistics operations."
        }
      },
      {
        "@type": "Question",
        "name": "Is the facility suitable for heavy machinery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our infrastructure supports oversized equipment and vehicles."
        }
      },
      {
        "@type": "Question",
        "name": "How can businesses start using Open Yard Storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Businesses can contact our team to discuss storage requirements and get a tailored solution."
        }
      }
    ]
  },
  "/open-yard-storage-facility": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "url": "https://www.openyardstorage.com/open-yard-storage-facility",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How is pricing calculated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pricing is based on the amount of outdoor space required, rental duration, storage type, and any operational requirements such as equipment access or vehicle movement."
        }
      },
      {
        "@type": "Question",
        "name": "What is open yard storage used for?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Open yard storage is designed for equipment, construction materials, vehicles, shipping containers, steel products, oversized cargo, and industrial assets that do not require enclosed warehouse storage."
        }
      },
      {
        "@type": "Question",
        "name": "Who typically uses open yard storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Construction companies, logistics providers, engineering contractors, transport businesses, manufacturing companies, oil and gas contractors, and equipment rental firms commonly use outdoor storage facilities."
        }
      },
      {
        "@type": "Question",
        "name": "Is the yard secured?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every OSS storage facility includes CCTV surveillance, perimeter fencing, controlled entry, and monitored access to protect stored assets."
        }
      },
      {
        "@type": "Question",
        "name": "Can heavy trucks access the storage yard?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. The facilities are designed to accommodate trailers, articulated trucks, cranes, forklifts, and other heavy transport vehicles with sufficient manoeuvring space."
        }
      },
      {
        "@type": "Question",
        "name": "Is short-term rental available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. OSS offers both short-term and long-term rental options, making it suitable for temporary construction projects, seasonal operations, and ongoing industrial storage."
        }
      },
      {
        "@type": "Question",
        "name": "What materials can be stored in the yard?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Businesses commonly store construction materials, pipes, steel sections, machinery, shipping containers, industrial equipment, vehicles, scaffolding, timber, and oversized project components."
        }
      },
      {
        "@type": "Question",
        "name": "Can storage space be increased during a project?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Businesses can scale their storage area as project requirements change, subject to space availability within the OSS facility network."
        }
      },
      {
        "@type": "Question",
        "name": "Is the facility located near major transport routes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. OSS facilities offer convenient access to the E311 and E611 highways, helping businesses reduce transport time and improve operational efficiency."
        }
      },
      {
        "@type": "Question",
        "name": "Why choose OSS for open yard storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "OSS combines secure facilities, flexible contracts, experienced logistics support, strategic locations, and scalable outdoor storage solutions that help businesses manage equipment and materials efficiently while reducing operational complexity."
        }
      }
    ]
  },
  "/blogs/how-to-choose-shipping-cargo-services-in-dubai-a-guide-to-logistics-management-in-the-uae": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.openyardstorage.com/blogs/how-to-choose-shipping-cargo-services-in-dubai-a-guide-to-logistics-management-in-the-uae"
    },
    "headline": "How to Choose Shipping Cargo Services in Dubai: A Guide to Logistics Management in the UAE",
    "description": "Moving goods efficiently involves several connected processes, making logistics coordination an important part of cargo transportation. Effective shipping and logistics management includes arranging cargo collection, transportation, temporary storage where required, and final delivery.",
    "image": "https://cdn.sanity.io/images/wlhljrl6/production/8d500030e52ed9d363bf877e4f83ab80f79eb17e-875x437.png",
    "author": {
      "@type": "Organization",
      "name": "OSS Energy Logistics",
      "url": "https://www.openyardstorage.com/blogs/how-to-choose-shipping-cargo-services-in-dubai-a-guide-to-logistics-management-in-the-uae"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OSS Energy Logistics",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.openyardstorage.com/logos/oss-logo.png"
      }
    },
    "datePublished": "2026-11-04",
    "dateModified": "2026-12-09"
  },
  "/blogs/how-to-prepare-international-shipments-a-guide-to-cargo-freight-forwarders": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.openyardstorage.com/blogs/how-to-prepare-international-shipments-a-guide-to-cargo-freight-forwarders"
    },
    "headline": "How to Prepare International Shipments: A Guide to Cargo Freight Forwarders",
    "description": "International shipping involves more than just transporting goods from one country to another. Businesses must prepare accurate documentation, select suitable packaging, coordinate transportation, and understand customs requirements to help shipments reach their destination without unnecessary delays. Missing paperwork, incorrect cargo details, or not proper packaging can lead to additional costs and disruptions to delivery schedules.",
    "image": "https://cdn.sanity.io/images/wlhljrl6/production/c12915f14ff3b90471916de1b0a9278700ce343f-875x437.png",
    "author": {
      "@type": "Organization",
      "name": "OSS Energy Logistics",
      "url": "https://www.openyardstorage.com/blogs/how-to-prepare-international-shipments-a-guide-to-cargo-freight-forwarders"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OSS Energy Logistics",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.openyardstorage.com/logos/oss-logo.png"
      }
    },
    "datePublished": "2026-11-04",
    "dateModified": "2026-12-09"
  },
};
