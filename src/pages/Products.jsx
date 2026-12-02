// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { ProductContext } from "../context/ProductProvider";

// import Price from "../components/Price";
// import AddToCart from "../components/AddToCart";

// const Products = () => {
//   const { products } = useContext(ProductContext);
//   const navigate = useNavigate();

//   // All categories
//   const categories = [
//     "singing-bowls",
//     "ritual-items",
//     "statues",
//     "shankha",
//     "himalayas-art&paintings",
//     "himalayas-hemp",
//     "himalayas-crystals",
//     "himalayas-healingcollections",
//   ];

//   // Format category name
//   const formatTitle = (category) => {
//     return category
//       .split("-")
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(" ");
//   };

//   // Remove HTML tags from description
//   const cleanDescription = (description) => {
//     if (!description) return "";

//     const doc = new DOMParser().parseFromString(description, "text/html");

//     return doc.body.textContent.replace(/\s+/g, " ").trim();
//   };

//   // Truncate description
//   const truncateText = (text, limit) => {
//     if (!text) return "";

//     const words = text.split(" ");

//     return words.length > limit
//       ? words.slice(0, limit).join(" ") + "..."
//       : text;
//   };

//   // Filter products for each category
//   const categoryProducts = {};

//   categories.forEach((category) => {
//     if (category === "singing-bowls") {
//       // Only Chakra singing bowls
//       categoryProducts[category] = products.filter(
//         (product) =>
//           product.category === "singing-bowls" &&
//           product.subcategory === "chakra",
//       );
//     } else {
//       // Products belonging to other categories
//       categoryProducts[category] = products.filter(
//         (product) => product.category === category,
//       );
//     }
//   });

//   return (
//     <div className="min-h-screen px-4 lg:px-10 py-8">
//       {categories.map((category) => (
//         <div key={category} className="mt-8">
//           {/* Category Heading */}
//           <h2 className="text-2xl font-bold mb-3 text-center">
//             {formatTitle(category)}
//           </h2>

//           {categoryProducts[category].length > 0 ? (
//             <>
//               {/* Product Grid */}
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {categoryProducts[category].slice(0, 4).map((product) => (
//                   <div
//                     key={product._id}
//                     className="w-full flex flex-col p-3 lg:p-6 bg-white shadow-lg gap-2 cursor-pointer"
//                   >
//                     {/* Product Images */}
//                     <div
//                       onClick={() => navigate(`/product/${product._id}`)}
//                       className="relative w-full aspect-square overflow-hidden group"
//                     >
//                       {product.images?.[0] && (
//                         <img
//                           src={product.images[0]}
//                           alt={product.name}
//                           loading="lazy"
//                           className="object-cover w-full h-full absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
//                         />
//                       )}

//                       {product.images?.[1] && (
//                         <img
//                           src={product.images[1]}
//                           alt={product.name}
//                           loading="lazy"
//                           className="object-cover w-full h-full absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//                         />
//                       )}
//                     </div>

//                     {/* Product Details */}
//                     <div className="flex flex-col gap-2">
//                       <div>
//                         <h3 className="text-left text-[#111111] font-bold text-base capitalize">
//                           {product.name}
//                         </h3>

//                         <p className="text-[#606060] font-edensor text-base">
//                           {truncateText(
//                             cleanDescription(product.description),
//                             20,
//                           )}
//                         </p>
//                       </div>

//                       {/* Price and Cart */}
//                       <div className="flex justify-between items-center">
//                         <Price amount={product.price} />
//                         <AddToCart product={product} />
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* See More */}
//               <div className="flex w-full items-end justify-end mt-3">
//                 <button
//                   onClick={() => navigate(`/${category}`)}
//                   className="underline hover:text-red-300"
//                 >
//                   See more
//                 </button>
//               </div>
//             </>
//           ) : (
//             <p className="text-center text-gray-500 py-6">
//               No products available.
//             </p>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Products;

import React, { useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductProvider";

import Price from "../components/Price";
import AddToCart from "../components/AddToCart";

// Category slug (as stored on the product) -> label shown on the tab
const categories = [
  { slug: "singing-bowls", label: "Singing Bowls" },
  { slug: "ritual-items", label: "Ritual Items" },
  { slug: "statues", label: "Statues" },
  { slug: "shankha", label: "Shankha" },
  { slug: "himalayas-art&paintings", label: "Art & Paintings" },
  { slug: "himalayas-hemp", label: "Hemp" },
  { slug: "himalayas-crystals", label: "Crystals" },
  { slug: "himalayas-healingcollections", label: "Healing Collections" },
];

// Remove HTML tags from description
const cleanDescription = (description) => {
  if (!description) return "";
  const doc = new DOMParser().parseFromString(description, "text/html");
  return doc.body.textContent.replace(/\s+/g, " ").trim();
};

// Truncate description
const truncateText = (text, limit) => {
  if (!text) return "";
  const words = text.split(" ");
  return words.length > limit ? words.slice(0, limit).join(" ") + "..." : text;
};

const Products = () => {
  const { products } = useContext(ProductContext);
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState(categories[0].slug);

  // All products of the selected category
  const visibleProducts = useMemo(
    () => (products || []).filter((p) => p.category === activeCategory),
    [products, activeCategory],
  );

  const activeLabel =
    categories.find((c) => c.slug === activeCategory)?.label || "";

  return (
    <div className="min-h-screen bg-white font-poppins">
      <div className="max-w-[1450px] mx-auto px-6 md:px-12 lg:px-20 py-10 lg:py-14">
        <h1 className="text-3xl lg:text-4xl text-[#0B4D81] font-edensor font-medium">
          Our Products
        </h1>
        <p className="mt-2 text-[#666666] text-sm lg:text-base max-w-2xl">
          Handcrafted in Nepal. Choose a category to see everything in it.
        </p>

        {/* Category tabs */}
        <div className="mt-8 flex gap-6 sm:gap-8 overflow-x-auto border-b border-gray-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`shrink-0 pb-3 -mb-px text-sm sm:text-base font-medium border-b-2 transition-colors whitespace-nowrap ${
                cat.slug === activeCategory
                  ? "border-[#bb2821] text-[#0B4D81]"
                  : "border-transparent text-gray-500 hover:text-[#0B4D81]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-gray-500">
          {activeLabel} · {visibleProducts.length}{" "}
          {visibleProducts.length === 1 ? "product" : "products"}
        </p>

        {/* Product grid */}
        {visibleProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <div
                key={product._id}
                className="flex flex-col bg-white border border-gray-200 rounded p-4"
              >
                {/* Product images (second image shows on hover) */}
                <div
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="relative w-full aspect-square overflow-hidden rounded cursor-pointer group bg-gray-50"
                >
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        product.images?.[1] ? "group-hover:opacity-0" : ""
                      }`}
                    />
                  )}

                  {product.images?.[1] && (
                    <img
                      src={product.images[1]}
                      alt={product.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>

                {/* Product details */}
                <div className="mt-4 flex flex-col flex-1">
                  <h3
                    onClick={() => navigate(`/product/${product._id}`)}
                    className="text-[#111111] font-semibold text-base capitalize cursor-pointer hover:text-[#0B4D81]"
                  >
                    {product.name}
                  </h3>

                  <p className="mt-1 text-[#606060] text-sm leading-6">
                    {truncateText(cleanDescription(product.description), 20)}
                  </p>

                  <div className="mt-auto pt-4 flex justify-between items-center gap-3">
                    <Price amount={product.price} />
                    <AddToCart product={product} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-500">
            No products available in this category yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default Products;
