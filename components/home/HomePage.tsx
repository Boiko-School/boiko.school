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
  Teachers,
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
        <Photos />
        <FormatDay />
        <Reviews />
        <Team />
        <Advantages />
        <Teachers />
        <Interview />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
