import {
  Advantages,
  Cambridge,
  Contact,
  Faq,
  Footer,
  Founder,
  FormatDay,
  Header,
  Hero,
  Interview,
  MobileBar,
  Photos,
  Reviews,
  Safety,
  Stories,
  Teachers,
  Trust,
} from '@/components/home/sections';

export default function HomePage() {
  return (
    <>
      <Header />
      <main style={{ marginTop: 'var(--site-header-height)' }}>
        <Hero />
        <Stories />
        <Trust />
        <Cambridge />
        <Safety />
        <Photos />
        <FormatDay />
        <Reviews />
        <Advantages />
        <Founder />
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
