import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function NewArrivals() {
  const newArrivals = products.filter(p => p.id < 100).slice(0, 8);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-black text-center mb-16 tracking-tighter">
          NEW ARRIVALS
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/all">
            <button className="px-16 py-5 bg-white text-black rounded-full border-2 text-lg font-medium hover:bg-black hover:text-white transition">
              View All
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}