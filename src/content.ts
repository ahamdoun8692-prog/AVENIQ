export type Locale = "fr" | "en" | "ar";
export type Page =
  | "home"
  | "services"
  | "portfolio"
  | "about"
  | "pricing"
  | "contact"
  | "privacy"
  | "cookies"
  | "terms"
  | "legal";

export const locales: Locale[] = ["fr", "en", "ar"];

export const routeSegments: Record<Locale, Record<Page, string>> = {
  fr: {
    home: "",
    services: "services",
    portfolio: "realisations",
    about: "a-propos",
    pricing: "tarifs",
    contact: "contact",
    privacy: "politique-confidentialite",
    cookies: "politique-cookies",
    terms: "conditions",
    legal: "mentions-legales",
  },
  en: {
    home: "",
    services: "services",
    portfolio: "projects",
    about: "about",
    pricing: "pricing",
    contact: "contact",
    privacy: "privacy-policy",
    cookies: "cookie-policy",
    terms: "terms",
    legal: "legal-notice",
  },
  ar: {
    home: "",
    services: "services",
    portfolio: "projects",
    about: "about",
    pricing: "pricing",
    contact: "contact",
    privacy: "privacy-policy",
    cookies: "cookie-policy",
    terms: "terms",
    legal: "legal-notice",
  },
};

const projectUrls = [
  "https://alloboisdechauffage.vercel.app",
  "https://alzahiri-decor.vercel.app",
  "https://vemicascensseur.vercel.app",
  "https://florinzaarestaurant.netlify.app/",
  "https://traiteurloubnacasa.com",
];

export const projects = projectUrls.map((url, index) => ({
  url,
  host: new URL(url).hostname.replace(/^www\./, ""),
  index: String(index + 1).padStart(2, "0"),
}));

export const content = {
  fr: {
    language: "Français",
    shortLanguage: "FR",
    dir: "ltr",
    nav: {
      home: "Accueil",
      services: "Services",
      portfolio: "Projets",
      about: "À propos",
      pricing: "Tarifs",
      contact: "Contact",
      quote: "Parlons de votre projet",
      menu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    hero: {
      eyebrow: "Votre vision, notre prochain projet",
      headline: "Le digital, pensé pour aller plus loin.",
      intro:
        "AVENIQ imagine et développe des expériences numériques utiles, soignées et conçues autour de votre activité.",
      primary: "Découvrir nos services",
      secondary: "Parlons de votre projet",
      scroll: "Défiler pour découvrir",
      formTitle: "Parlons de votre projet.",
      trust: "Créativité, technologie et innovation.",
    },
    nextMove: {
      eyebrow: "AVENIQ / LA SUITE VOUS APPARTIENT",
      description:
        "Un site, une marque, une idée à faire grandir. Choisissez votre point de départ — nous construirons la suite avec vous.",
      cta: "DÉMARRER UN PROJET",
      select: "Choisir ce service",
      services: [
        {
          id: "website",
          title: "Créer un site web",
          description: "Une présence en ligne claire, rapide et pensée pour vos objectifs.",
        },
        {
          id: "ecommerce",
          title: "Lancer une boutique en ligne",
          description: "Faites découvrir vos produits et simplifiez le passage à l’achat.",
        },
        {
          id: "brand",
          title: "Créer une marque",
          description: "Donnez forme à une identité visuelle cohérente et mémorable.",
        },
        {
          id: "digital",
          title: "Créer une solution digitale",
          description: "Imaginez un outil numérique adapté à un besoin bien précis.",
        },
      ],
    },
    about: {
      eyebrow: "À propos d’AVENIQ",
      title: "Des expériences numériques qui ont du sens.",
      body:
        "AVENIQ est une marque digitale moderne, portée par la créativité, la technologie et l’innovation. Nous créons des expériences numériques pertinentes et aidons les entreprises à grandir grâce à la technologie.",
      points: [
        "Des solutions pensées autour de votre activité",
        "Un équilibre entre design, usage et technologie",
        "Une approche claire, du premier échange à la livraison",
      ],
      cta: "En savoir plus",
      imageAlt: "Espace créatif AVENIQ avec un ordinateur portable et des maquettes web.",
    },
    services: {
      eyebrow: "Ce que nous faisons",
      title: "Des solutions digitales pour faire avancer vos idées.",
      intro:
        "De la première esquisse à la mise en ligne, chaque solution est adaptée à votre besoin.",
      items: [
        {
          title: "Développement web",
          description:
            "Des sites web rapides, accessibles et responsives, conçus autour de vos objectifs.",
        },
        {
          title: "Design UI/UX",
          description:
            "Des interfaces claires et des parcours intuitifs qui mettent votre expérience au premier plan.",
        },
        {
          title: "Solutions e-commerce",
          description:
            "Des boutiques en ligne pensées pour présenter vos produits et simplifier les achats.",
        },
        {
          title: "CMS & tableaux de bord",
          description:
            "Des espaces de gestion pour organiser vos contenus et les maintenir à jour.",
        },
        {
          title: "Branding & design graphique",
          description:
            "Des supports visuels cohérents pour exprimer votre identité sur les canaux numériques.",
        },
        {
          title: "Solutions QR code",
          description:
            "Des expériences QR utiles pour relier vos supports physiques à vos contenus numériques.",
        },
        {
          title: "SEO & maintenance web",
          description:
            "Des bases SEO soignées et un accompagnement de maintenance selon le périmètre convenu.",
        },
        {
          title: "Stratégie digitale",
          description:
            "Une réflexion structurée pour aligner vos priorités, vos outils et vos objectifs numériques.",
        },
      ],
      cta: "Discuter de votre besoin",
    },
    pricing: {
      eyebrow: "Offres",
      title: "Tarifs",
      intro:
        "Choisissez une formule selon vos besoins. Les détails et le périmètre sont confirmés avant le démarrage.",
      popular: "Le plus choisi",
      from: "À partir de",
      customPrice: "Sur devis",
      selected: "Offre sélectionnée",
      choose: "Choisir cette offre",
      packages: [
        {
          name: "Starter",
          price: "650",
          description: "Les essentiels pour lancer une présence en ligne.",
          features: [
            "Jusqu’à 5 pages",
            "Design moderne et professionnel",
            "Design responsive (mobile, tablette et ordinateur)",
            "SEO de base",
            "Formulaire de contact",
            "Intégration WhatsApp",
            "Liens vers les réseaux sociaux",
            "Intégration Google Maps",
            "Sécurité de base",
            "Optimisation des images et du chargement",
            "Mise en ligne du site",
          ],
        },
        {
          name: "Professional",
          price: "850",
          description: "Davantage de contrôle et de personnalisation.",
          features: [
            "Tout ce qui est inclus dans Starter",
            "Jusqu’à 8 pages",
            "Design personnalisé selon l’identité de l’activité",
            "Espace d’administration destiné au client et sécurisé",
            "Gestion des textes et des images",
            "Gestion des projets et des services",
            "Modification des contenus sans coder",
            "SEO optimisé",
            "Animations et interactions modernes",
            "Formulaire de contact avancé",
            "Optimisation des performances",
          ],
        },
        {
          name: "Premium",
          price: "1 350",
          description: "Une expérience personnalisée avec des outils avancés.",
          features: [
            "Tout ce qui est inclus dans Professional",
            "Jusqu’à 12 pages",
            "Design premium entièrement personnalisé",
            "Espace d’administration client avancé",
            "Gestion complète des contenus",
            "Animations et transitions avancées",
            "Galerie photo et vidéo",
            "SEO avancé",
            "Intégrations personnalisées",
            "Sécurité renforcée",
            "Intégration d’analytics sous réserve du consentement utilisateur",
            "Tests sur ordinateur, mobile et navigateurs",
            "Assistance après livraison",
          ],
        },
        {
          name: "Sur Mesure",
          price: "",
          description: "Un périmètre construit autour de besoins spécifiques.",
          features: [
            "Nombre de pages personnalisé",
            "Design entièrement personnalisé",
            "Fonctionnalités spécifiques",
            "Tableau de bord personnalisé",
            "Développement de base de données et backend",
            "Intégrations API",
            "Réservations et prises de rendez-vous",
            "Solutions e-commerce",
            "Automatisation avancée",
            "Maintenance et assistance personnalisées",
          ],
        },
      ],
      conditionsTitle: "Conditions commerciales",
      conditions: [
        "Le domaine et l’hébergement ne sont pas inclus ; ils sont payés séparément par le client.",
        "Paiement : 20 % à l’avance et 80 % à la livraison.",
        "Moyen de paiement : virement bancaire uniquement.",
        "Le délai de livraison dépend de la complexité du projet.",
        "L’acompte initial est remboursable si le client annule avant le début des travaux.",
        "La propriété dépend de l’accord du projet.",
        "Les modifications suivent la politique convenue au préalable.",
      ],
      note:
        "Le périmètre de chaque projet et les modalités applicables sont confirmés avant le démarrage.",
    },
    portfolio: {
      eyebrow: "Projets sélectionnés",
      title: "Des idées transformées en expériences numériques.",
      intro:
        "Découvrez une sélection de projets. Chaque lien s’ouvre sur le site correspondant.",
      visit: "Visiter le site",
      labels: ["Chauffage", "Décoration", "Ascenseur", "Restaurant", "Traiteur"],
    },
    workflow: {
      eyebrow: "Notre méthode",
      title: "Du premier échange à la mise en ligne.",
      steps: [
        {
          title: "Échange & analyse",
          description:
            "Nous clarifions votre activité, vos besoins, votre périmètre et vos objectifs.",
        },
        {
          title: "Proposition & conception",
          description:
            "Nous définissons une direction adaptée, puis préparons la structure et le design.",
        },
        {
          title: "Développement & validation",
          description:
            "Nous réalisons le projet, effectuons les tests nécessaires et intégrons vos retours.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions fréquentes",
      items: [
        {
          question: "Quels types de projets pouvez-vous réaliser ?",
          answer:
            "AVENIQ propose du développement web, du design UI/UX, des solutions e-commerce, des CMS et tableaux de bord, du branding, des solutions QR code, du SEO et de la maintenance, ainsi que de la stratégie digitale.",
        },
        {
          question: "Combien de temps faut-il pour réaliser un projet ?",
          answer:
            "Le délai de livraison dépend de la complexité du projet. Le calendrier est discuté et confirmé avant le démarrage.",
        },
        {
          question: "Proposez-vous des solutions sur mesure ?",
          answer:
            "Oui. L’offre Sur Mesure peut couvrir un périmètre et des fonctionnalités personnalisés, confirmés avec vous avant le début des travaux.",
        },
        {
          question: "Quels sont les moyens et les conditions de paiement ?",
          answer:
            "Le paiement s’effectue par virement bancaire : 20 % à l’avance et 80 % à la livraison. L’acompte initial est remboursable si le client annule avant le début des travaux.",
        },
        {
          question: "Le domaine et l’hébergement sont-ils inclus ?",
          answer:
            "Non. Le domaine et l’hébergement sont exclus des tarifs et sont payés séparément par le client.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Faisons avancer votre prochain projet.",
      intro:
        "Décrivez votre idée et vos besoins. Vous pouvez aussi nous contacter directement sur WhatsApp ou Instagram.",
      formTitle: "Parlez-nous de votre projet.",
      serviceLabel: "Service souhaité",
      servicePlaceholder: "Choisir un service (facultatif)",
      serviceSelected: "Service sélectionné",
      name: "Nom et prénom",
      phone: "Téléphone",
      email: "E-mail",
      message: "Votre message",
      submit: "Envoyer le message",
      sending: "Envoi en cours…",
      success:
        "Merci pour votre message. Il a bien été envoyé.",
      successFallback:
        "Votre message est prêt. Contactez-nous directement sur WhatsApp.",
      failure:
        "L’envoi n’a pas abouti. Réessayez ou contactez-nous sur WhatsApp.",
      config:
        "Le formulaire sera disponible dès que la configuration Supabase sera ajoutée.",
      required: "Veuillez remplir ce champ.",
      emailInvalid: "Saisissez une adresse e-mail valide.",
      whatsapp: "Écrire sur WhatsApp",
      instagram: "Suivre sur Instagram",
      privacyNote:
        "La politique de confidentialité sera publiée après validation. Évitez d’inclure des informations sensibles dans ce message.",
    },
    legal: {
      privacyTitle: "Politique de confidentialité",
      cookiesTitle: "Politique relative aux cookies",
      termsTitle: "Conditions générales",
      noticeTitle: "Mentions légales",
      placeholderTitle: "Contenu à valider",
      placeholder:
        "Le contenu juridique final sera ajouté et validé par le propriétaire du site avant publication. Aucune information juridique ou déclaration de conformité n’est affirmée ici.",
      owner: "Nom du propriétaire : à compléter.",
      registration: "Informations d’enregistrement : à compléter.",
      address: "Adresse professionnelle : à compléter.",
      email: "Adresse e-mail officielle : à compléter.",
      termsSuppliedTitle: "Conditions commerciales communiquées",
      termsSupplied:
        "Ces éléments sont fournis à titre informatif et ne remplacent pas les conditions contractuelles finales. Le texte juridique complet reste à fournir et à valider.",
      back: "Retour à l’accueil",
    },
    footer: {
      tagline: "Beyond Digital.",
      description:
        "AVENIQ crée des expériences numériques pertinentes, à la rencontre de la créativité et de la technologie.",
      pages: "Explorer",
      legal: "Informations légales",
      services: "Services",
      contact: "Nous contacter",
      phone: "Téléphone",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      rights: "Tous droits réservés.",
      location: "",
    },
    notFound: {
      eyebrow: "Erreur 404",
      title: "Cette page est introuvable.",
      text: "Le lien est peut-être incorrect ou la page a été déplacée.",
      cta: "Retour à l’accueil",
    },
  },
  en: {
    language: "English",
    shortLanguage: "EN",
    dir: "ltr",
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Projects",
      about: "About",
      pricing: "Pricing",
      contact: "Contact",
      quote: "Let’s talk about your project",
      menu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "Your vision, our next project",
      headline: "Digital, designed to go further.",
      intro:
        "AVENIQ shapes and builds thoughtful digital experiences, made around your business.",
      primary: "Explore our services",
      secondary: "Let’s talk about your project",
      scroll: "Scroll to explore",
      formTitle: "Tell us about your project.",
      trust: "Creativity, technology and innovation.",
    },
    nextMove: {
      eyebrow: "AVENIQ / YOUR NEXT CHAPTER",
      description:
        "A website, a brand, an idea ready to grow. Choose where to begin — we’ll build what comes next with you.",
      cta: "START A PROJECT",
      select: "Choose this service",
      services: [
        {
          id: "website",
          title: "Build a Website",
          description: "A clear, fast online presence shaped around your goals.",
        },
        {
          id: "ecommerce",
          title: "Launch an E-commerce",
          description: "Showcase your products and make it easier to buy.",
        },
        {
          id: "brand",
          title: "Create a Brand",
          description: "Build a coherent and memorable visual identity.",
        },
        {
          id: "digital",
          title: "Build a Digital Solution",
          description: "Design a digital tool around a specific need.",
        },
      ],
    },
    about: {
      eyebrow: "About AVENIQ",
      title: "Digital experiences with purpose.",
      body:
        "AVENIQ is a modern digital brand built around creativity, technology and innovation. We create meaningful digital experiences and help businesses grow through technology.",
      points: [
        "Solutions shaped around your business",
        "A balance of design, usability and technology",
        "A clear approach from first conversation to delivery",
      ],
      cta: "More about us",
      imageAlt: "AVENIQ creative workspace with a laptop and web design mockups.",
    },
    services: {
      eyebrow: "What we do",
      title: "Digital solutions to move your ideas forward.",
      intro:
        "From the first sketch to launch, every solution is shaped around your needs.",
      items: [
        {
          title: "Web development",
          description:
            "Fast, accessible and responsive websites built around your goals.",
        },
        {
          title: "UI/UX design",
          description:
            "Clear interfaces and intuitive journeys that put the experience first.",
        },
        {
          title: "E-commerce solutions",
          description:
            "Online stores designed to showcase your products and make buying easier.",
        },
        {
          title: "CMS & admin dashboards",
          description:
            "Management spaces to organize your content and keep it up to date.",
        },
        {
          title: "Branding & graphic design",
          description:
            "Consistent visual assets to express your identity across digital channels.",
        },
        {
          title: "QR code solutions",
          description:
            "Useful QR experiences connecting physical materials to digital content.",
        },
        {
          title: "SEO & website maintenance",
          description:
            "Careful SEO foundations and maintenance support within the agreed scope.",
        },
        {
          title: "Digital strategy",
          description:
            "A structured approach to align your priorities, tools and digital goals.",
        },
      ],
      cta: "Discuss your needs",
    },
    pricing: {
      eyebrow: "Packages",
      title: "A clear starting point for your project.",
      intro:
        "Choose a package for your needs. Scope and details are confirmed before work begins.",
      popular: "Most selected",
      from: "Starting at",
      customPrice: "Custom quote",
      selected: "Selected package",
      choose: "Choose this package",
      packages: [
        {
          name: "Starter",
          price: "650",
          description: "The essentials for launching an online presence.",
          features: [
            "Up to 5 pages",
            "Modern, professional design",
            "Responsive design (mobile, tablet and desktop)",
            "Basic SEO",
            "Contact form",
            "WhatsApp integration",
            "Social media links",
            "Google Maps integration",
            "Basic security",
            "Image and loading optimization",
            "Website deployment",
          ],
        },
        {
          name: "Professional",
          price: "850",
          description: "More control and personalization.",
          features: [
            "Everything included in Starter",
            "Up to 8 pages",
            "Custom design based on the business identity",
            "Secure client-facing Admin Space",
            "Text and image management",
            "Project and service management",
            "Content editing without coding",
            "Optimized SEO",
            "Modern animations and interactions",
            "Advanced contact form",
            "Performance optimization",
          ],
        },
        {
          name: "Premium",
          price: "1,350",
          description: "A tailored experience with advanced tools.",
          features: [
            "Everything included in Professional",
            "Up to 12 pages",
            "Fully customized premium design",
            "Advanced client-facing Admin Space",
            "Complete content management",
            "Advanced animations and transitions",
            "Photo and video gallery",
            "Advanced SEO",
            "Custom integrations",
            "Enhanced security",
            "Analytics integration subject to user consent",
            "Desktop, mobile and browser testing",
            "Post-delivery assistance",
          ],
        },
        {
          name: "Sur Mesure",
          price: "",
          description: "A scope built around specific requirements.",
          features: [
            "Custom page count",
            "Fully custom design",
            "Specific functionalities",
            "Custom dashboard",
            "Database and backend development",
            "API integrations",
            "Booking and reservations",
            "E-commerce solutions",
            "Advanced automation",
            "Personalized maintenance and support",
          ],
        },
      ],
      conditionsTitle: "Business terms",
      conditions: [
        "Domain and hosting are excluded and paid separately by the client.",
        "Payment: 20% advance and 80% upon delivery.",
        "Payment method: Bank Transfer only.",
        "Delivery time depends on project complexity.",
        "The initial payment is refundable if the client cancels before work starts.",
        "Ownership depends on the project agreement.",
        "Modifications follow the previously agreed policy.",
      ],
      note:
        "Project scope and applicable terms are confirmed before work begins.",
    },
    portfolio: {
      eyebrow: "Selected work",
      title: "Ideas shaped into digital experiences.",
      intro:
        "Explore a selection of projects. Each link opens the corresponding website.",
      visit: "Visit website",
      labels: ["Heating", "Decor", "Elevator", "Restaurant", "Catering"],
    },
    workflow: {
      eyebrow: "How we work",
      title: "From first conversation to launch.",
      steps: [
        {
          title: "Discovery & analysis",
          description:
            "We clarify your business, needs, scope and project goals.",
        },
        {
          title: "Proposal & design",
          description:
            "We define a suitable direction, then shape the structure and design.",
        },
        {
          title: "Development & review",
          description:
            "We build the project, run necessary tests and incorporate your feedback.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          question: "What kinds of projects can you work on?",
          answer:
            "AVENIQ offers web development, UI/UX design, e-commerce solutions, CMS and dashboards, branding, QR code solutions, SEO and maintenance, and digital strategy.",
        },
        {
          question: "How long does a project take?",
          answer:
            "Delivery time depends on project complexity. The schedule is discussed and confirmed before work begins.",
        },
        {
          question: "Do you offer custom solutions?",
          answer:
            "Yes. The Sur Mesure package can cover a custom scope and functionality, confirmed with you before work starts.",
        },
        {
          question: "What are the payment terms?",
          answer:
            "Payment is by bank transfer: 20% in advance and 80% upon delivery. The initial payment is refundable if the client cancels before work starts.",
        },
        {
          question: "Are domain and hosting included?",
          answer:
            "No. Domain and hosting are excluded from the package prices and paid separately by the client.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s move your next project forward.",
      intro:
        "Tell us about your idea and needs. You can also reach us directly on WhatsApp or Instagram.",
      formTitle: "Tell us about your project.",
      serviceLabel: "Service you’re interested in",
      servicePlaceholder: "Choose a service (optional)",
      serviceSelected: "Selected service",
      name: "Full name",
      phone: "Phone",
      email: "Email",
      message: "Your message",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you. Your message has been sent.",
      successFallback:
        "Your message is ready. Please contact us directly on WhatsApp.",
      failure:
        "The message could not be sent. Please try again or contact us on WhatsApp.",
      config:
        "The form will be available once Supabase configuration has been added.",
      required: "Please complete this field.",
      emailInvalid: "Enter a valid email address.",
      whatsapp: "Message us on WhatsApp",
      instagram: "Follow on Instagram",
      privacyNote:
        "The privacy policy will be published after approval. Please avoid including sensitive information in this message.",
    },
    legal: {
      privacyTitle: "Privacy Policy",
      cookiesTitle: "Cookie Policy",
      termsTitle: "Terms & Conditions",
      noticeTitle: "Legal Notice",
      placeholderTitle: "Content pending approval",
      placeholder:
        "Final legal content will be added and approved by the site owner before publication. No legal information or compliance claim is made here.",
      owner: "Legal owner name: to be provided.",
      registration: "Business registration details: to be provided.",
      address: "Business address: to be provided.",
      email: "Official email address: to be provided.",
      termsSuppliedTitle: "Business terms provided",
      termsSupplied:
        "These details are shared for information and do not replace final contractual terms. Complete legal text remains to be provided and approved.",
      back: "Back to home",
    },
    footer: {
      tagline: "Beyond Digital.",
      description:
        "AVENIQ creates meaningful digital experiences where creativity meets technology.",
      pages: "Explore",
      legal: "Legal",
      services: "Services",
      contact: "Get in touch",
      phone: "Phone",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      rights: "All rights reserved.",
      location: "",
    },
    notFound: {
      eyebrow: "Error 404",
      title: "This page could not be found.",
      text: "The link may be incorrect or the page may have moved.",
      cta: "Back to home",
    },
  },
  ar: {
    language: "العربية",
    shortLanguage: "AR",
    dir: "rtl",
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      portfolio: "المشاريع",
      about: "من نحن",
      pricing: "الأسعار",
      contact: "اتصل بنا",
      quote: "لنتحدث عن مشروعك",
      menu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      eyebrow: "رؤيتك، مشروعنا القادم",
      headline: "حلول رقمية تساعدك على التقدم.",
      intro:
        "تصمم AVENIQ تجارب رقمية هادفة وتطورها بما يتناسب مع نشاطك التجاري.",
      primary: "اكتشف خدماتنا",
      secondary: "لنتحدث عن مشروعك",
      scroll: "مرر لاكتشاف المزيد",
      formTitle: "أخبرنا عن مشروعك.",
      trust: "الإبداع والتكنولوجيا والابتكار.",
    },
    nextMove: {
      eyebrow: "AVENIQ / خطوتك التالية",
      description:
        "موقع أو علامة تجارية أو فكرة قابلة للنمو. اختر نقطة البداية، وسنبني معك ما يأتي بعدها.",
      cta: "ابدأ مشروعاً",
      select: "اختر هذه الخدمة",
      services: [
        {
          id: "website",
          title: "إنشاء موقع إلكتروني",
          description: "حضور رقمي واضح وسريع مصمم لتحقيق أهدافك.",
        },
        {
          id: "ecommerce",
          title: "إطلاق متجر إلكتروني",
          description: "اعرض منتجاتك واجعل عملية الشراء أكثر سهولة.",
        },
        {
          id: "brand",
          title: "إنشاء علامة تجارية",
          description: "هوية بصرية متناسقة يسهل تذكرها.",
        },
        {
          id: "digital",
          title: "إنشاء حل رقمي",
          description: "أداة رقمية مصممة لتلبية احتياج محدد.",
        },
      ],
    },
    about: {
      eyebrow: "عن AVENIQ",
      title: "تجارب رقمية ذات معنى.",
      body:
        "AVENIQ علامة رقمية حديثة تقوم على الإبداع والتكنولوجيا والابتكار. نعمل على ابتكار تجارب رقمية هادفة ومساعدة الشركات على النمو من خلال التكنولوجيا.",
      points: [
        "حلول مصممة بما يناسب نشاطك",
        "توازن بين التصميم وسهولة الاستخدام والتكنولوجيا",
        "منهج واضح من أول تواصل حتى التسليم",
      ],
      cta: "تعرف علينا",
      imageAlt: "مساحة عمل إبداعية لـ AVENIQ مع حاسوب محمول ونماذج لتصميم المواقع.",
    },
    services: {
      eyebrow: "ماذا نقدم",
      title: "حلول رقمية تدفع أفكارك إلى الأمام.",
      intro: "من الفكرة الأولى إلى الإطلاق، نصمم الحل بما يتناسب مع احتياجاتك.",
      items: [
        {
          title: "تطوير الويب",
          description: "مواقع سريعة ومتاحة ومتجاوبة مصممة لتحقيق أهدافك.",
        },
        {
          title: "تصميم واجهات وتجربة المستخدم",
          description: "واجهات واضحة وتجارب سهلة تضع المستخدم في المقام الأول.",
        },
        {
          title: "حلول التجارة الإلكترونية",
          description: "متاجر إلكترونية لعرض منتجاتك وتسهيل عمليات الشراء.",
        },
        {
          title: "أنظمة إدارة المحتوى ولوحات التحكم",
          description: "مساحات إدارية لتنظيم محتواك والحفاظ على تحديثه.",
        },
        {
          title: "الهوية والتصميم الجرافيكي",
          description: "مواد بصرية متناسقة للتعبير عن هويتك عبر القنوات الرقمية.",
        },
        {
          title: "حلول رموز QR",
          description: "تجارب QR تربط المواد المطبوعة بمحتواك الرقمي.",
        },
        {
          title: "تحسين محركات البحث وصيانة المواقع",
          description: "أساسيات SEO ودعم الصيانة ضمن النطاق المتفق عليه.",
        },
        {
          title: "الاستراتيجية الرقمية",
          description: "منهج منظم لمواءمة أولوياتك وأدواتك وأهدافك الرقمية.",
        },
      ],
      cta: "ناقش احتياجاتك",
    },
    pricing: {
      eyebrow: "الباقات",
      title: "بداية واضحة لمشروعك.",
      intro: "اختر الباقة المناسبة لاحتياجاتك. يتم تأكيد التفاصيل والنطاق قبل بدء العمل.",
      popular: "الأكثر اختياراً",
      from: "ابتداءً من",
      customPrice: "عرض سعر مخصص",
      selected: "الباقة المختارة",
      choose: "اختر هذه الباقة",
      packages: [
        {
          name: "Starter",
          price: "650",
          description: "الأساسيات لإطلاق حضورك على الإنترنت.",
          features: [
            "حتى 5 صفحات",
            "تصميم حديث واحترافي",
            "تصميم متجاوب (الهاتف واللوحي والحاسوب)",
            "تحسين SEO أساسي",
            "نموذج تواصل",
            "دمج واتساب",
            "روابط وسائل التواصل الاجتماعي",
            "دمج خرائط Google",
            "أمان أساسي",
            "تحسين الصور وسرعة التحميل",
            "نشر الموقع",
          ],
        },
        {
          name: "Professional",
          price: "850",
          description: "تحكم أكبر وخيارات تخصيص أكثر.",
          features: [
            "كل ما تتضمنه باقة Starter",
            "حتى 8 صفحات",
            "تصميم مخصص لهوية النشاط التجاري",
            "مساحة إدارة آمنة مخصصة للعميل",
            "إدارة النصوص والصور",
            "إدارة المشاريع والخدمات",
            "تعديل المحتوى دون برمجة",
            "تحسين SEO",
            "حركات وتفاعلات حديثة",
            "نموذج تواصل متقدم",
            "تحسين الأداء",
          ],
        },
        {
          name: "Premium",
          price: "1,350",
          description: "تجربة مخصصة بأدوات متقدمة.",
          features: [
            "كل ما تتضمنه باقة Professional",
            "حتى 12 صفحة",
            "تصميم متميز مخصص بالكامل",
            "مساحة إدارة متقدمة للعميل",
            "إدارة كاملة للمحتوى",
            "حركات وانتقالات متقدمة",
            "معرض صور وفيديو",
            "تحسين SEO متقدم",
            "تكاملات مخصصة",
            "حماية معززة",
            "دمج التحليلات رهناً بموافقة المستخدم",
            "اختبار الحاسوب والهاتف والمتصفحات",
            "مساعدة بعد التسليم",
          ],
        },
        {
          name: "حسب الطلب",
          price: "",
          description: "نطاق عمل مصمم لتلبية احتياجات محددة.",
          features: [
            "عدد صفحات مخصص",
            "تصميم مخصص بالكامل",
            "وظائف محددة",
            "لوحة تحكم مخصصة",
            "تطوير قاعدة البيانات والواجهة الخلفية",
            "تكاملات API",
            "الحجز والمواعيد",
            "حلول التجارة الإلكترونية",
            "أتمتة متقدمة",
            "صيانة ودعم مخصصان",
          ],
        },
      ],
      conditionsTitle: "الشروط التجارية",
      conditions: [
        "النطاق والاستضافة غير مشمولين، ويدفع العميل تكلفتهما بشكل منفصل.",
        "الدفع: 20٪ مقدماً و80٪ عند التسليم.",
        "طريقة الدفع: تحويل بنكي فقط.",
        "مدة التسليم تعتمد على مدى تعقيد المشروع.",
        "يُسترد المبلغ المدفوع مقدماً إذا ألغى العميل المشروع قبل بدء العمل.",
        "تتحدد الملكية وفقاً لاتفاق المشروع.",
        "تخضع التعديلات للسياسة المتفق عليها مسبقاً.",
      ],
      note: "يتم تأكيد نطاق المشروع والشروط المطبقة قبل بدء العمل.",
    },
    portfolio: {
      eyebrow: "مشاريع مختارة",
      title: "أفكار تتحول إلى تجارب رقمية.",
      intro: "تصفح مجموعة من المشاريع. يفتح كل رابط الموقع المعني.",
      visit: "زيارة الموقع",
      labels: ["التدفئة", "الديكور", "المصاعد", "مطعم", "تموين"],
    },
    workflow: {
      eyebrow: "منهجية العمل",
      title: "من أول تواصل إلى إطلاق المشروع.",
      steps: [
        {
          title: "التواصل والتحليل",
          description: "نحدد طبيعة نشاطك واحتياجاتك ونطاق المشروع وأهدافه.",
        },
        {
          title: "المقترح والتصميم",
          description: "نحدد التوجه المناسب ثم نعد الهيكل والتصميم.",
        },
        {
          title: "التطوير والمراجعة",
          description: "ننّفذ المشروع ونجري الاختبارات اللازمة وندمج ملاحظاتك.",
        },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "إجابات عن أسئلتك",
      items: [
        {
          question: "ما أنواع المشاريع التي يمكنكم تنفيذها؟",
          answer:
            "تقدم AVENIQ تطوير الويب وتصميم الواجهات وتجربة المستخدم والتجارة الإلكترونية وأنظمة إدارة المحتوى ولوحات التحكم والهوية البصرية وحلول QR وتحسين محركات البحث والصيانة والاستراتيجية الرقمية.",
        },
        {
          question: "كم يستغرق تنفيذ المشروع؟",
          answer: "تعتمد مدة التسليم على مدى تعقيد المشروع، ويتم تأكيد الجدول قبل بدء العمل.",
        },
        {
          question: "هل تقدمون حلولاً مخصصة؟",
          answer:
            "نعم. يمكن أن تشمل باقة حسب الطلب نطاقاً ووظائف مخصصة يتم الاتفاق عليها قبل بدء العمل.",
        },
        {
          question: "ما شروط وطرق الدفع؟",
          answer:
            "يتم الدفع عن طريق التحويل البنكي: 20٪ مقدماً و80٪ عند التسليم. يُسترد المبلغ المدفوع مقدماً إذا ألغى العميل المشروع قبل بدء العمل.",
        },
        {
          question: "هل النطاق والاستضافة مشمولان؟",
          answer: "لا. النطاق والاستضافة غير مشمولين ويدفع العميل تكلفتهما بشكل منفصل.",
        },
      ],
    },
    contact: {
      eyebrow: "اتصل بنا",
      title: "لنعمل معاً على مشروعك القادم.",
      intro: "أخبرنا عن فكرتك واحتياجاتك. يمكنك التواصل معنا مباشرة عبر واتساب أو إنستغرام.",
      formTitle: "أخبرنا عن مشروعك.",
      serviceLabel: "الخدمة التي ترغب بها",
      servicePlaceholder: "اختر خدمة (اختياري)",
      serviceSelected: "الخدمة المختارة",
      name: "الاسم الكامل",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      message: "رسالتك",
      submit: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      success: "شكراً لك. تم إرسال رسالتك.",
      successFallback: "رسالتك جاهزة. يرجى التواصل معنا مباشرة عبر واتساب.",
      failure: "تعذر إرسال الرسالة. حاول مرة أخرى أو تواصل معنا عبر واتساب.",
      config: "سيصبح النموذج متاحاً بعد إضافة إعدادات Supabase.",
      required: "يرجى تعبئة هذا الحقل.",
      emailInvalid: "يرجى إدخال بريد إلكتروني صالح.",
      whatsapp: "راسلنا عبر واتساب",
      instagram: "تابعنا على إنستغرام",
      privacyNote:
        "سيتم نشر سياسة الخصوصية بعد اعتمادها. يرجى تجنب إدراج معلومات حساسة في هذه الرسالة.",
    },
    legal: {
      privacyTitle: "سياسة الخصوصية",
      cookiesTitle: "سياسة ملفات تعريف الارتباط",
      termsTitle: "الشروط والأحكام",
      noticeTitle: "إشعار قانوني",
      placeholderTitle: "المحتوى بانتظار الاعتماد",
      placeholder:
        "ستتم إضافة المحتوى القانوني النهائي واعتماده من مالك الموقع قبل النشر. لا يتم تقديم معلومات قانونية أو ادعاءات امتثال هنا.",
      owner: "اسم المالك القانوني: يُستكمل لاحقاً.",
      registration: "بيانات تسجيل النشاط التجاري: تُستكمل لاحقاً.",
      address: "عنوان النشاط التجاري: يُستكمل لاحقاً.",
      email: "البريد الإلكتروني الرسمي: يُستكمل لاحقاً.",
      termsSuppliedTitle: "الشروط التجارية المقدمة",
      termsSupplied:
        "هذه التفاصيل مقدمة للعلم ولا تحل محل الشروط التعاقدية النهائية. لا يزال النص القانوني الكامل بانتظار التقديم والاعتماد.",
      back: "العودة إلى الرئيسية",
    },
    footer: {
      tagline: "Beyond Digital.",
      description: "تبتكر AVENIQ تجارب رقمية هادفة تجمع بين الإبداع والتكنولوجيا.",
      pages: "استكشف",
      legal: "معلومات قانونية",
      services: "الخدمات",
      contact: "تواصل معنا",
      phone: "الهاتف",
      whatsapp: "واتساب",
      instagram: "إنستغرام",
      rights: "جميع الحقوق محفوظة.",
      location: "",
    },
    notFound: {
      eyebrow: "خطأ 404",
      title: "تعذر العثور على هذه الصفحة.",
      text: "قد يكون الرابط غير صحيح أو ربما تم نقل الصفحة.",
      cta: "العودة إلى الرئيسية",
    },
  },
} as const;

export type SiteContent = (typeof content)[Locale];
