import Link from 'next/link';
import Image from 'next/image';

export default function BrowseByDressStyle() {
  const categories = [
    { name: "Casual", slug: "casual", image: "/images/banners/banner1.png" },
    { name: "Formal", slug: "formal", image: "/images/banners/banner2.png" },
    { name: "Party",  slug: "party",  image: "/images/banners/banner3.png" },
    { name: "Gym",    slug: "gym",    image: "/images/banners/banner4.png" },
  ];

  return (
    <section className="py-20 bg-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-16 tracking-tighter">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="grid grid-cols-12 gap-6">

          <Link
            href={`/shop?category=${categories[0].slug}`}
            className="col-span-12 md:col-span-6 lg:col-span-5 group"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 h-96 lg:h-full">
              <Image
                src={categories[0].image}
                alt="Casual"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <h3 className="absolute bottom-10 left-10 text-4xl md:text-5xl font-bold text-white">
                Casual
              </h3>
            </div>
          </Link>

          <Link
            href={`/shop?category=${categories[1].slug}`}
            className="col-span-12 md:col-span-6 lg:col-span-7 group"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 h-80 lg:h-96">
              <Image
                src={categories[1].image}
                alt="Formal"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <h3 className="absolute bottom-10 left-10 text-4xl md:text-5xl font-bold text-white">
                Formal
              </h3>
            </div>
          </Link>

          <Link
            href={`/shop?category=${categories[2].slug}`}
            className="col-span-12 md:col-span-7 lg:col-span-7 group"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 h-80 lg:h-96">
              <Image
                src={categories[2].image}
                alt="Party"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <h3 className="absolute bottom-10 left-10 text-4xl md:text-5xl font-bold text-white">
                Party
              </h3>
            </div>
          </Link>

          <Link
            href={`/shop?category=${categories[3].slug}`}
            className="col-span-12 md:col-span-5 lg:col-span-5 group"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 h-96 lg:h-full">
              <Image
                src={categories[3].image}
                alt="Gym"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <h3 className="absolute bottom-10 left-10 text-4xl md:text-5xl font-bold text-white">
                Gym
              </h3>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}