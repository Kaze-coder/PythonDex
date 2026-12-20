import Head from "next/head";
import GlobalHeader from "../components/layout/GlobalHeader";
import GlobalFooter from "../components/layout/GlobalFooter";
import CourseLandingPage from "../components/python/CourseLandingPage";
import { PYTHON_METATAGS as M, PYTHON_ENROLLMENT } from "../data/pythonCourseData";

export default function PythonPage() {
  const jsonLd = [
    M.courseSchema,
    M.faqSchema,
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: M.breadCrumbs },
  ];

  return (
    <>
      <Head>
        <title>{M.title}</title>
        <meta name="description" content={M.description} />
        <meta property="og:title" content={M.ogTitle} />
        <meta property="og:description" content={M.ogDescription} />
        <meta property="og:image" content={M.image} />
        <meta property="og:type" content={M.og.type} />
        <meta property="og:url" content={M.og.url} />
        <meta name="twitter:card" content={M.twitter.card} />
        <meta name="twitter:site" content={M.twitter.site} />
        <meta name="twitter:creator" content={M.twitter.creator} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <GlobalHeader />
      <CourseLandingPage internalCourseName="python" enrollment={PYTHON_ENROLLMENT} />
      <GlobalFooter disableMarginTop />
    </>
  );
}
