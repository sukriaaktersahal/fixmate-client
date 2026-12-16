import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";

// FixMate homepage
export default function Home() {
  return(
    <main>
      {/* Premium Hero Section */}
      <Hero/>

      {/* Popular Repair Categories */}
      <Categories/>

      {/* How FixMate Works */}
      <HowItWorks/>

      {/* Why Choose FixMate */}
      <WhyChooseUs/>

    </main>
  );
}
