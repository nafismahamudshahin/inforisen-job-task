import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Services, Steps } from "@/components/sections/Services";
import { PaymentMethods } from "@/components/sections/Payments";
import { Features } from "@/components/sections/Features";
import { Story, Advantages } from "@/components/sections/Story";
import { Benefit, Affiliate } from "@/components/sections/Benefit";
import { Trust, Testimonials, Countries } from "@/components/sections/Social";
import { Faq, Blog, PayWith } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-black">
      <Navbar />
      <Hero />
      <Intro />
      <Services />
      <Steps />
      <PaymentMethods />
      <Features id="features" />
      <Story />
      <Advantages />
      <Benefit />
      <Affiliate />
      <Trust />
      <Features />
      <Testimonials />
      <Countries />
      <Faq />
      <Blog />
      <PayWith />
      <Footer />
    </main>
  );
}
