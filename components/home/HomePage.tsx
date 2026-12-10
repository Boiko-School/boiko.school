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
        <Cambridge />
        <Safety />
        <Advantages />
        <Photos />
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
