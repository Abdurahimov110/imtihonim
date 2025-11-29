import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function AllProductsSection() {
  const newArrivals = products
    .filter(p => p.id < 100)
    .sort((a, b) => b.id - a.id)
    .slice(0, 8);

  const topSelling = products.filter(p => p.id >= 100);

  return (
    <>
      <section className="py-20 bg-gray-50">


        <h2 className="text-5xl font-black text-center mb-16 tracking-tight">
          ALL PRODACT
        </h2>

        <div className="max-w-7xl mx-auto px-6">


          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 mb-[50]">
            {topSelling.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>


        </div>
      </section>
    </>
  );
}