import Head from 'next/head';
import Script from 'next/script';
import Desk from '@components/Desk';

const description =
  'Niranjan Kumar (NiRUS) is a software engineer in Berlin who runs Nirus Labs and writes at CoderRocks.';

export default function Home() {
  return (
    <>
      <Head>
        <title>NiRUS — Niranjan Kumar</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://nirus.org/" />
        <link rel="icon" href="/images/nirus.svg" />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="NiRUS — Niranjan Kumar" />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://nirus.org/" />
        <meta property="og:image" content="https://nirus.org/images/nirus_large.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-DMKKYQ9YDK" />
      <Script
        id="analytics"
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-DMKKYQ9YDK');",
        }}
      />
      <Desk />
    </>
  );
}
