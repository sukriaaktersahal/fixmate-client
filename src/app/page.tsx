import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";

// FixMate homepage
export default function Home() {
  return (
    <main>
      {/* Premium Hero Section */}
      <Hero/>

      {/* Popular Repair Categories */}
      <Categories/>

    </main>
  );
}
