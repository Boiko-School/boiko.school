import Script from 'next/script';
import {
  Advantages,
  Cambridge,
  Contact,
  Faq,
  Footer,
  FormatDay,
  Header,
  Hero,
  Interview,
  MobileBar,
  Photos,
  Reviews,
  Safety,
  Team,
  Trust,
} from '@/components/home/sections';

export default function HomePage() {
  return (
    <>
      <Header />
      <main style={{ marginTop: 'var(--site-header-height)' }}>
        <Hero />
        <Trust />
        <Advantages />
          <Photos />
          <Cambridge />
          <Safety />
          <FormatDay />
        <Reviews />
        <Team />
        <Interview />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
