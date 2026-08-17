import Banner from "@/components/Banner";
import Contact from "@/components/Contactform";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Topbar from "@/components/Topbar";
import WhyVitaFlow from "@/components/WhyVitaFlow";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-slate-950">
      <Topbar />
      <Header />

      <main className="flex-1">
        <Banner />
        <WhyVitaFlow />
        <HowItWorks />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
