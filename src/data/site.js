import mediaAssets from "./media.json";
const B = "https://www.codersarth.com";
const media = mediaAssets;
const asset = (url) => media[url] ?? "";
export const SITE = B;
export const LOGO_WHITE = asset(`${B}/images/logo/white_logo.webp`);
export const LOGO_BLACK = asset(`${B}/images/logo/black_logo.webp`);
export const services = [
  {
    t: "Web Development Solutions",
    tag: "Web Dev",
    href: "/web-development-solutions",
    d: "We design and develop modern, high-performance websites and web applications that deliver exceptional user experiences. Whether you need a business website, customer portal, SaaS platform, or enterprise solution.",
  },
  {
    t: "Digital Marketing",
    tag: "Marketing",
    href: "/digital-marketing",
    d: "Boost your online presence with CodersArth’s digital marketing services. We use SEO, PPC, social media, and content marketing to drive traffic, generate leads, and increase conversions.",
  },
  {
    t: "Software Development",
    tag: "Software",
    href: "/software-development",
    d: "Build scalable, secure, and high-performance software solutions with CodersArth. We develop custom web, mobile, and enterprise applications tailored to your business needs.",
  },
  {
    t: "Ai & Data Solutions",
    tag: "Software",
    href: "/ai-data-solutions",
    d: "Codersarth helps businesses use AI and Data Analytics to automate work, understand customers, make faster decisions, and build smart solutions like chatbots, BI dashboards, OCR, ML models, and predictive analytics.",
  },
  {
    t: "Government & E-Governance Solutions",
    tag: "Software",
    href: "/government-it-solutions",
    d: "Empowering digital transformation with secure, scalable, and reliable technology solutions by CodersArth Technologies.",
  },
  {
    t: "Cloud, Devops & It Infrastructure",
    tag: "Software",
    href: "/cloud-devops-it-infrastructure",
    d: "Build secure, scalable, and automated technology infrastructure for faster business growth.",
  },
  {
    t: "Cybersecurity & Quality Assurance",
    tag: "Software",
    href: "/cybersecurity-quality-assurance",
    d: "Secure your software, improve product quality, and deliver reliable digital experiences.",
  },
  {
    t: "It Consulting & Dedicated Teams",
    tag: "Software",
    href: "/it-consulting-dedicated-teams",
    d: "CodersArth Technologies offers IT consulting and dedicated development teams to help businesses with software development, product engineering, digital transformation, project delivery, modernization, and long-term technology partnerships.",
  },
  {
    t: "App Development Services",
    tag: "Mobile",
    href: "/app-development",
    d: "CodersArth Technologies provides custom app development services for startups, businesses, enterprises, and public sector projects. We design and develop mobile applications that are fast, secure, easy to use, and built to support real business growth.",
  },
  {
    t: "Graphic Design Services",
    tag: "Marketing",
    href: "/graphic-design",
    d: "CodersArth Technologies offers graphic design services including logo design, branding, social media creatives, brochure design, banner design, business profile design, UI graphics, and marketing materials to strengthen your brand identity.",
  },
];
export const packages = [
  ["Starter", "/packages/starter"],
  ["Growth", "/packages/growth"],
  ["Enterprise", "/packages/enterprise"],
  ["Compare Plans", "/packages/compare-plans"],
];
export const clients = [
  {
    n: "ThetaByte Solution",
    img: "thetabyte.webp",
    alt: "Codersarth trusted by Thetabyte Solution",
  },
  {
    n: "RTI",
    img: "logorama.webp",
    alt: "Codersarth trusted by Rama Technical Institute",
  },
  {
    n: "Mascot Softweb",
    img: "mascot.png",
    alt: "Codersarth trusted by Mascot Softweb Solution",
  },
  {
    n: "CS Technology",
    img: "cstech.webp",
    alt: "Codersarth trusted by CS Technology",
  },
  {
    n: "Saudi Arabia",
    img: "saudi.webp",
    alt: "Codersarth trusted by a Saudi Arabia based client",
  },
].map((c) => ({ ...c, img: asset(`${B}/images/client_logo/${c.img}`) }));
const t = (n, c, img, slug) => ({
  n,
  c,
  img: asset(`${B}/images/tech_logos/${img}`),
  ...(slug ? { href: `/${slug}` } : {}),
});
export const techGroups = [
  {
    title: "Frontend Technologies",
    items: [
      t("React", "Frontend", "reactjs.png", "react-js-development-company"),
      t("Next.js", "Framework", "nextjs.png", "next-js-development-company"),
      t("Vue.js", "Frontend", "vuejs.png", "vue-js-development-company"),
      t("Angular", "Frontend", "angular.png", "angular-development-company"),
      t("HTML5", "Markup", "html.png", "html5-development-company"),
      t("CSS3", "Styling", "css.png", "css3-development-company"),
      t(
        "JavaScript",
        "Frontend",
        "javascript.png",
        "javascript-development-company",
      ),
      t(
        "TypeScript",
        "Frontend",
        "typescript.png",
        "typescript-development-company",
      ),
      t(
        "Tailwind CSS",
        "UI",
        "tailwind.png",
        "tailwind-css-development-company",
      ),
      t("Bootstrap", "UI", "bootstrap.png", "bootstrap-development-company"),
    ],
  },
  {
    title: "Backend Technologies",
    items: [
      t("Node.js", "Backend", "nodejs.png", "node-js-development-company"),
      t(
        "Express.js",
        "Framework",
        "express.png",
        "express-js-development-company",
      ),
      t("Python", "Backend", "python.png", "python-development-company"),
      t("Django", "Framework", "django.png", "django-development-company"),
      t("FastAPI", "Framework", "fastapi.png", "fastapi-development-company"),
      t("PHP", "Backend", "php.png", "php-development-company"),
      t("Laravel", "Framework", "laravel.png", "laravel-development-company"),
      t(
        "CodeIgniter",
        "Framework",
        "codeignitor.png",
        "codeigniter-development-company",
      ),
      t("Java", "Backend", "java.png", "java-development-company"),
      t(
        "Spring Boot",
        "Framework",
        "springboot.png",
        "spring-boot-development-company",
      ),
      t("Golang", "Backend", "golang.png", "golang-development-company"),
      t(
        "Kafka",
        "Event Stream",
        "kafka.png",
        "apache-kafka-development-company",
      ),
      t("OpenAI / GPT", "AI", "openai.png", "openai-gpt-development-company"),
    ],
  },
  {
    title: "Android Development",
    items: [
      t("Flutter", "Mobile", "flutter.png", "flutter-app-development-company"),
      t(
        "React Native",
        "Mobile",
        "react_native.png",
        "react-native-app-development-company",
      ),
    ],
  },
  {
    title: "Database Technologies",
    items: [
      t("PostgreSQL", "Database", "postgres.png"),
      t("MySQL", "Database", "mysql.png"),
      t("SQLite", "Database", "sqlite.png"),
      t("SQL Server", "Database", "sql_server.png"),
      t("MongoDB", "NoSQL", "mongo.png"),
      t("Cassandra", "NoSQL", "cassandra.png"),
      t("Redis", "Cache DB", "redis.png"),
      t("ClickHouse", "Analytics", "Clickhouse.png"),
      t("Elasticsearch", "Search DB", "elastic.png"),
    ],
  },
];
export const faqs = [
  [
    "Do you build custom websites and web applications for businesses?",
    "Yes. We design and develop custom websites, business websites, and full-scale web applications — from marketing sites to e-commerce stores and customer portals. Every website we build is fast, mobile-responsive, and SEO-friendly, so it looks great and helps you rank higher and convert more visitors into customers.",
  ],
  [
    "What digital marketing services do you offer to grow my online presence?",
    "We offer full-service digital marketing including SEO (search engine optimization), social media marketing, Google Ads/PPC campaigns, and content marketing. Our focus is on improving your search rankings, driving qualified traffic, and generating real leads — not just vanity metrics.",
  ],
  [
    "Can you build custom software for my specific business needs?",
    "Absolutely. Custom software development is one of our core services — we build tailored solutions like CRM systems, ERP software, booking platforms, and internal business tools designed around your exact workflow, instead of forcing you to adapt to an off-the-shelf product.",
  ],
  [
    "Do you offer AI and data-driven solutions for businesses?",
    "Yes, we build AI & data solutions including intelligent automation, chatbots, predictive analytics, and custom dashboards that turn raw data into actionable business insights — helping you save time, cut manual work, and make faster, data-backed decisions.",
  ],
  [
    "Do you work with government agencies or public sector organizations?",
    "Yes, we provide government IT solutions built to meet the security, compliance, and accessibility standards public sector projects require — including e-governance portals, citizen service platforms, and secure internal systems for government departments and agencies.",
  ],
  [
    "Can you help with cloud hosting, DevOps, and IT infrastructure management?",
    "Yes. Our cloud, DevOps & IT infrastructure services cover cloud migration, server setup, and CI/CD pipeline automation on platforms like AWS, Azure, and Google Cloud — keeping your applications fast, secure, and scalable as your business grows.",
  ],
  [
    "Do you provide cybersecurity and software testing (QA) services?",
    "Yes, we offer cybersecurity & quality assurance services including vulnerability assessments, penetration testing, and manual and automated QA testing — catching security gaps and bugs before they reach your users, so your website, app, or software stays safe and reliable.",
  ],
  [
    "Can I hire a dedicated development team or get IT consulting from CodersArth?",
    "Yes. If you need extra development capacity or expert guidance, we offer IT consulting & dedicated teams — skilled developers, designers, and project managers who work as an extension of your in-house team on a flexible, ongoing basis.",
  ],
  [
    "Do you build mobile apps for Android and iOS?",
    "Yes, we specialize in mobile app development for both Android and iOS, including native and cross-platform apps built with React Native and Flutter. From idea to App Store launch, we handle UI/UX design, development, testing, and deployment.",
  ],
  [
    "Do you offer graphic design and branding services?",
    "Yes, our graphic design services include logo design, brand identity, marketing collateral, and UI/UX design for web and mobile products. Strong visual branding helps your business build trust and stand out from competitors online.",
  ],
];
export const testimonials = [
  {
    i: "VP",
    n: "Ved Prakash Singh",
    r: "Software Engineer, NIC",
    q: "Codersarth Technologies is a premier software development company offering custom software, mobile apps, web solutions, ERP/CRM systems, cloud services, and IT consulting. We deliver secure, scalable, and innovative digital solutions that fuel business growth and long-term success.",
  },
  {
    i: "AK",
    n: "Alauddin Khan",
    r: "IT Admin, Carzio/Amazon-SA",
    q: "Absolutely impressed with the quality and professionalism! The team delivered a stunning, fast, and fully responsive website that exceeded my expectations. Communication was clear, deadlines were met, and they truly understood my vision. Highly recommend for anyone looking for top-tier web development services! Thank you CodersArth.",
  },
  {
    i: "MT",
    n: "Mukund Nath Tripathi",
    r: "Business Analyst, Margsoft",
    q: "CodersArth Technologies is a trusted IT solutions provider delivering innovative digital services, robust software products, and result-oriented online strategies. With a strong commitment to quality and customer satisfaction, the company empowers startups, SMEs, and enterprises to achieve sustainable business growth through reliable and scalable technology solutions.",
  },
  {
    i: "DV",
    n: "Drishti",
    r: "SEO Specialist, Zoopup",
    q: "With CodersArth Technologies, and I’m honestly very satisfied with their work. Their ERP/CRM solutions in Lucknow are well-structured, efficient, and perfectly tailored to business needs. The team is responsive, supportive, and quick to understand what the client actually wants. They also handle foreign client projects with great professionalism, which shows their capability and expertise on a global level.",
  },
];
