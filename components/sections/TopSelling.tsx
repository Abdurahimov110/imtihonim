import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function TopSelling() {
  const topSelling = products.filter(p => p.id >= 100);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-black text-center mb-16 tracking-tighter">
          TOP SELLING
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {topSelling.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/all">
            <button className="px-12 py-4 bg-white text-black rounded-full border-2 font-medium hover:bg-black hover:text-white transition">
              View All
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}