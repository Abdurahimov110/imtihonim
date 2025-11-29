// // app/product/[id]/page.tsx   ← TO‘G‘RI JOY!

// import { products } from '@/data/products';
// import ProductDetail from '@/components/product/ProductDetail';

// export default function ProductPage({ params }: { params: { id: string } }) {
//   const product = products.find(p => p.id === Number(params.id));

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-2xl">
//         Mahsulot topilmadi
//       </div>
//     );
//   }

//   return <ProductDetail product={product} />;
// }