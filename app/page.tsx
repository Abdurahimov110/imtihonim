import BrowseByDressStyle from '@/components/sections/BrowseByDressStyle';
import HappyCustomers from '@/components/sections/HappyCustomers';
import Hero from '@/components/sections/Hero';
import NewArrivals from '@/components/sections/NewArrivals';
import TopSelling from '@/components/sections/TopSelling';

export default function Home() {
  return (
    <>
      <Hero />
      <NewArrivals />
      <TopSelling />
      <BrowseByDressStyle />
      <HappyCustomers />
    </>
  );
};
