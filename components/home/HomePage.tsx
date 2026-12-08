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
      <main id="top">
        <Hero />
        <Trust />
        <Advantages />
          <Photos />
          {/*<Cambridge />
        <FormatDay />
           <Safety />
        <Reviews />
        <Team />
        <Interview />
        <Faq />*/}
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
