import Hero from '../components/home/Hero';
import BestSellers from '../components/home/BestSellers';

export default function HomePage() {
  return (
    <main className="bg-zinc-950 text-zinc-50 min-h-screen selection:bg-red-500 selection:text-white">
      <Hero />
      <BestSellers />
    </main>
  );
}