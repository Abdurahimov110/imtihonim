import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import hero from "../public/images/Hero.png"


export default function Hero() {
  return (
    <>
      <section className="relative w-full h-screen bg-[#F3F4F6] overflow-hidden">
        <Image
          src="/images/Hero.png"
          alt="Hero"
          fill
          priority
          className="object-cover object-right md:object-center"
        />

        <div className="absolute inset-0 bg-linear-to-r from-#F3F4F6 via-#F3F4F6 to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl text-[#00000]">

              <h1 className="pt-[190] text-7xl font-black leading-tight tracking-tight">
                FIND CLOTHES<br />
                THAT MATCHES<br />
                YOUR STYLE
              </h1>

              <p className="mt-6 text-base md:text-lg text-[#a19d9d] leading-relaxed max-w-xl">
                Browse through our diverse range of meticulously crafted garments, designed
                to bring out your individuality and cater to your sense of style.
              </p>

              <Link href="/shop">
                <Button
                  size="lg"
                  className="mt-10 bg-black hover:bg-gray-800 text-white rounded-full px-12 py-7 text-lg font-semibold"
                >
                  Shop Now
                </Button>
              </Link>

              <div className="mt-16 flex flex-wrap items-start gap-8 md:gap-2 pb-[182]">
                <div className="text-center sm:text-left">
                  <div className="text-4xl sm:text-5xl lg:text-4xl font-black">200+</div>
                  <p className="text-sm md:text-base text-[#a19d9d] mt-2">International Brands</p>
                </div>
                <div className="hidden sm:block w-px h-20 bg-[#DAD8D9]" />
                <div className="text-center sm:text-left">
                  <div className="text-4xl sm:text-5xl lg:text-4xl font-black">2,000+</div>
                  <p className="text-sm md:text-base text-[#a19d9d] mt-2">High-Quality Products</p>
                </div>
                <div className="hidden sm:block w-px h-20 bg-[#DAD8D9]" />
                <div className="text-center sm:text-left">
                  <div className="text-4xl sm:text-5xl lg:text-4xl font-black">30,000+</div>
                  <p className="text-sm md:text-base text-[#a19d9d] mt-2">Happy Customers</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-10 ">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-20 xl:gap-28 text-white">


            <span className=" text-4xl font-thin tracking-widest uppercase"
              style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", letterSpacing: "0.3em" }}>
              Zara
            </span>

            <span className=" text-4xl font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Didot', 'Times New Roman', serif", letterSpacing: "0.15em" }}>
              Gucci
            </span>

            <span className=" text-4xl font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Prada', 'Helvetica Neue', sans-serif", letterSpacing: "0.25em" }}>
              Prada
            </span>

            <span className=" text-4xl font-light tracking-widest uppercase"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                letterSpacing: "0.35em"
              }}>
              Calvin Klein
            </span>

          </div>
        </div>
      </section>
    </>
  );
}