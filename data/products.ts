
export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews?: number;
  image: string;
  description: string;
  colors?: string[];
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    price: 120,
    rating: 4.5,
    reviews: 132,
    image: "/images/products/1.png",
    description: "Classic cotton t-shirt with tape details on sleeves.",
    colors: ["black", "white"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240,
    oldPrice: 260,
    rating: 3.5,
    reviews: 89,
    image: "/images/products/2.png",
    description: "Stretch denim skinny fit jeans.",
    colors: ["blue"],
    sizes: ["28", "30", "32", "34"]
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180,
    rating: 4.5,
    reviews: 210,
    image: "/images/products/3.png",
    description: "Classic checkered pattern shirt.",
    colors: ["red", "blue"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 130,
    oldPrice: 160,
    rating: 4.5,
    reviews: 156,
    image: "/images/products/4.png",
    description: "Striped sleeve casual t-shirt.",
    colors: ["orange", "black"],
    sizes: ["M", "L", "XL"]
  },

  {
    id: 101,
    name: "Striped Button-Up Shirt",
    price: 212,
    oldPrice: 232,
    discount: 20,
    rating: 5.0,
    reviews: 328,
    image: "/images/products/11.png",
    description: "Premium cotton striped long sleeve shirt.",
    colors: ["green", "white"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 102,
    name: "Courage Graphic T-shirt",
    price: 145,
    rating: 4.0,
    reviews: 187,
    image: "/images/products/22.png",
    description: "Bold graphic print cotton t-shirt with courage slogan.",
    colors: ["orange", "black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 103,
    name: "Loose Fit Bermuda Shorts",
    price: 80,
    rating: 3.0,
    reviews: 94,
    image: "/images/products/33.png",
    description: "Comfortable loose fit denim bermuda shorts.",
    colors: ["light-blue"],
    sizes: ["28", "30", "32", "34"]
  },
  {
    id: 104,
    name: "Faded Skinny Jeans",
    price: 210,
    rating: 4.5,
    reviews: 412,
    image: "/images/products/44.png",
    description: "Trendy faded black skinny jeans with perfect stretch.",
    colors: ["black", "dark-gray"],
    sizes: ["28", "30", "32", "34", "36"]
  },
];



