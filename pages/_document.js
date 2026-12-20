import Document, { Html, Head, Main, NextScript } from "next/document";
import { ServerStyleSheet } from "styled-components";

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Codédex",
  url: "https://www.codedex.io/",
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Codédex",
  url: "https://www.codedex.io",
  logo: "https://www.codedex.io/images/favicon.png",
  description:
    "Learn to code with interactive courses in Python, HTML, CSS, JavaScript and more",
  sameAs: ["https://twitter.com/codedex_io", "https://github.com/codedex-io"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["English"],
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Codédex",
      item: "https://www.codedex.io/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Codédex | Learn Python",
      item: "https://www.codedex.io/python",
    },
  ],
};

const COURSE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Learn Python Programming",
  description:
    "Learn Python programming from scratch with our free, interactive course. Master Python fundamentals, build real projects, and start your coding career. Perfect for beginners!",
  provider: {
    "@type": "EducationalOrganization",
    name: "Codédex",
    sameAs: "https://www.codedex.io",
  },
  educationalLevel: "Beginner",
  inLanguage: "en-US",
  availableLanguage: "en-US",
  teaches: [
    "Python programming basics",
    "Variables and data types",
    "Control flow and conditional statements",
    "Loops and iteration",
    "Functions and modules",
  ],
  isAccessibleForFree: true,
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
    courseWorkload: "PT40H",
  },
  keywords:
    "learn python, python course, python for beginners, python programming, learn to code, python tutorial, interactive python course",
  totalEnrollment: "1263199",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Python good for beginners to learn programming?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Python is widely considered the best programming language for beginners due to its simple, readable syntax and versatility. With Codédex, you can learn Python from scratch with interactive lessons and hands-on projects.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to learn Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can learn Python basics in 4-6 weeks with consistent practice. Codédex's Python course takes approximately 40 hours to complete, covering everything from variables to object-oriented programming.",
      },
    },
    {
      "@type": "Question",
      name: "Is learning Python free with Codédex?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Codédex's Python course is completely free. You get access to all lessons, coding exercises, and projects at no cost.",
      },
    },
    {
      "@type": "Question",
      name: "What can I build after learning Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "After learning Python, you can build web applications, data analysis tools, automation scripts, machine learning models, games, and more. Python's versatility makes it perfect for nearly any programming project.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need prior coding experience to learn Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No prior coding experience needed! Python is perfect for absolute beginners. Codédex's course starts from the very basics and gradually builds your skills through interactive exercises.",
      },
    },
  ],
};

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="UTF-8" />
          <meta httpEquiv="content-language" content="en-US" />
          <meta property="og:site_name" content="Codédex" />
          <meta property="og:locale" content="en_US" />
          <link
            rel="icon"
            type="image/png"
            href="/images/favicon.png"
            sizes="96x96"
          />
          <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/images/apple-touch-icon.png"
          />
          <link rel="canonical" href="https://www.codedex.io/python" />
          <meta property="og:title" content="Codédex | Learn Python" />
          <meta property="og:url" content="https://www.codedex.io/python" />
          <meta
            property="og:image"
            content="/images/python/python-og-seo.png"
          />
          <meta property="og:image:type" content="image/png" />
          <meta property="og:image:alt" content="Learn Python - For Beginners" />
          <meta
            property="og:description"
            content="Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python! It's free!"
          />
          <meta property="og:type" content="website" />
          <meta
            property="twitter:image"
            content="/images/python/python-og-seo.png"
          />
          <meta name="twitter:image:alt" content="Learn Python - For Beginners" />
          <meta name="twitter:title" content="Codédex | Learn Python" />
          <meta
            name="twitter:description"
            content="Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python! It's free!"
          />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@codedex_io" />
          <meta name="twitter:creator" content="@codedex_io" />
          <meta
            name="description"
            content="Learn Python programming from scratch with our free, interactive course. Master Python fundamentals, build real projects, and start your coding career. Perfect for beginners!"
          />
          <link
            rel="preload"
            as="image"
            href="/images/python/python-parallax-background.webp"
            imageSrcSet="/images/python/python-parallax-background.webp"
          />
          <link
            rel="preload"
            as="image"
            href="/images/python/python-parallax-foreground.webp"
            imageSrcSet="/images/python/python-parallax-foreground.webp"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            id="rich-seo-breadcrumbs"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(BREADCRUMB_SCHEMA),
            }}
          />
          <script
            type="application/ld+json"
            id="rich-seo-course"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_SCHEMA) }}
          />
          <script
            type="application/ld+json"
            id="rich-seo-faq"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
