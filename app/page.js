import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import Featured from '@/components/Featured';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-neutral-950 min-h-screen text-slate-100 selection:bg-amber-500 selection:text-neutral-950">
      <Navbar />
      <Hero />
      <Categories />
      <Featured />
      <Footer />
    </main>
  );
}