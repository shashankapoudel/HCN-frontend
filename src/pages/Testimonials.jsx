// import React, { useState } from "react";

// const testimonials = [
//   {
//     name: "Florenc",
//     text: "I am really happy for having chosen this shop. Anu was very helpful and kind. I really appreciate his gesture, in addition to my order, there was a rice paper postcard with Buddha's eyes. Beautiful thought and gratitude for his customers. Thanks from Italy",
//     avatar:
//       "https://i.etsystatic.com/iusa/c5eefa/112508488/iusa_75x75.112508488_lwyo.jpg?version=0",
//   },
//   {
//     name: "Stephanie",
//     text: "I OG picked this seller because they were in the states. The item did end up shipping from Nepal, but the seller reimbursed me the tariff cost. The seller sent me a video of the bowls before shipping to ensure I was happy with them. They are resonant, lovely & a LOT lighter than my larger set of bowls. Im happy to have something easier to travel with",
//     avatar:
//       "https://i.etsystatic.com/iusa/39215f/31070493/iusa_75x75.31070493_t5hd.jpg?version=0",
//   },
//   {
//     name: "Farah",
//     text: "I recently purchased cymbals from Nepal, and I am absolutely thrilled with them! The craftsmanship is exceptional, and you can truly feel the care and tradition that goes into each pair. The sound is rich, resonant, and beautifully balanced, making them perfect for both spiritual and musical purposes. They’ve become a cherished part of my collection, and I can tell they’ll last for many years to come. I highly recommend these cymbals to anyone looking for high-quality, authentic instruments with a deep connection to Nepali craftsmanship. A truly wonderful purchase!",
//     avatar:
//       "https://i.etsystatic.com/iusa/84dfa3/95684875/iusa_75x75.95684875_pui3.jpg?version=0",
//   },
//   {
//     name: "Etsy Buyer",
//     text: "I always told myself that I will get one when I have my own house, it took me a while to choose one and I’m so happy I went with this prayer wheel and this seller! It is absolutely beautiful, it came securely packaged and wrapped in a shiny red gift paper like a Christmas gift! Shipping was fast and seller included DHL tracking number. I placed it by my front door, that way it will remind me to say a prayer before leaving the house and to express gratitude for the blessings of my life and of very own home upon returning to it! Thank you so very much 🙏🏻🥰😁",
//     avatar:
//       "https://i.etsystatic.com/iusa/84dfa3/95684875/iusa_75x75.95684875_pui3.jpg?version=0",
//   },
//   {
//     name: "Alicja",
//     text: "Amazing transaction, professional service. Helpful. Easy. My singing bowl sounds incredibly good 👍 Highly recommend. Will buy again Love and Light",
//     avatar:
//       "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
//   },
//   {
//     name: "Lynn",
//     text: "Outstanding quality and quick response on my order!",
//     avatar:
//       "https://i.etsystatic.com/iusa/fd334c/29803078/iusa_75x75.29803078_9hvt.jpg?version=0",
//   },
//   {
//     name: "Melissa",
//     text: "This was a lovely seller who even included a personal note in the shipment. The singing bowls are beautiful and sound amazing. I highly recommend both the bowls and the seller.",
//     avatar:
//       "https://i.etsystatic.com/site-assets/images/avatars/default_avatar.png?width=75",
//   },
//   {
//     name: "Etsy Buyer",
//     text: "Good quality and the case it comes with is so helpful",
//     avatar:
//       "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
//   },
//   {
//     name: "Emily",
//     text: "We are thrilled with this beautiful treasure. THANK YOU!!",
//     avatar:
//       "https://i.etsystatic.com/iusa/c05b98/104937261/iusa_75x75.104937261_92us.jpg?version=0",
//   },
//   {
//     name: "Natalisa",
//     text: "Absolutely beautiful piece made with love from Nepal🥰 The sound is incredible, very grateful",
//     avatar:
//       "https://i.etsystatic.com/iusa/d214e8/117676858/iusa_75x75.117676858_bodh.jpg?version=0",
//   },
//   {
//     name: "Bianca",
//     text: "5 out of 5 stars. Lovely transaction overall. Very quick shipping coming from Nepal. Kind and efficient communication from shop owner. High quality instrument and accessories, and responsibly packed. Definitely go with this seller!",
//     avatar:
//       "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
//   },
//   {
//     name: "Megan",
//     text: "Easy company to work with - will definitely purchase more instruments in the future",
//     avatar:
//       "https://i.etsystatic.com/iusa/b3a16c/8453571/iusa_75x75.8453571.jpg?version=0",
//   },
//   {
//     name: "Ana",
//     text: "नमस्ते from Canada! What a pleasant experience! It makes me happy to have contributed and supported the local artisans of this wonderful, highly spiritual community! Your happiness is my happiness!",
//     avatar:
//       "https://i.etsystatic.com/iusa/52ef72/103981859/iusa_75x75.103981859_2ppm.jpg?version=0",
//   },
// ];

// // Shows the photo; falls back to an initial if the image fails to load
// function Avatar({ name, src }) {
//   const [failed, setFailed] = useState(false);

//   if (failed || !src) {
//     return (
//       <div className="w-12 h-12 shrink-0 rounded-full bg-[#0B4D81] text-white flex items-center justify-center font-medium">
//         {name.charAt(0).toUpperCase()}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={src}
//       alt={name}
//       loading="lazy"
//       onError={() => setFailed(true)}
//       className="w-12 h-12 shrink-0 rounded-full object-cover"
//     />
//   );
// }

// export default function TestimonialsPage() {
//   return (
//     <div className="min-h-screen bg-white font-poppins">
//       {/* ============ HEADER ============ */}
//       <section className="bg-[#0B4D81]">
//         <div className="max-w-[1300px] mx-auto px-6 md:px-12 lg:px-20 py-14 lg:py-20 text-center">
//           <p className="text-xs tracking-[3px] uppercase text-white/70">
//             Customer Reviews
//           </p>
//           <h1 className="mt-3 text-3xl md:text-5xl text-white font-edensor font-medium leading-tight">
//             You are the center of our universe
//           </h1>
//           <p className="mt-4 text-white/80 text-sm lg:text-base max-w-2xl mx-auto leading-7">
//             Words from the people who have brought our singing bowls and
//             handcrafted pieces into their homes.
//           </p>
//         </div>
//       </section>

//       {/* ============ TESTIMONIALS ============ */}
//       <section className="max-w-[1300px] mx-auto px-6 md:px-12 lg:px-20 py-12 lg:py-16">
//         <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
//           {testimonials.map((t, index) => (
//             <figure
//               key={index}
//               className="break-inside-avoid mb-6 bg-white border-4 border-gray-200 rounded p-6"
//             >
//               <blockquote className="text-sm lg:text-[15px] leading-7 text-[#555555]">
//                 {t.text}
//               </blockquote>
//               <figcaption className="mt-5 pt-5 border-t border-gray-100 flex items-center gap-3">
//                 <Avatar name={t.name} src={t.avatar} />
//                 <span className="font-medium text-[#0B4D81]">{t.name}</span>
//               </figcaption>
//             </figure>
//           ))}
//         </div>
//       </section>

//       {/* ============ GOOGLE REVIEWS ============ */}
//       <section className="bg-[#F5F9FD]">
//         <div className="max-w-[1000px] mx-auto px-6 md:px-12 py-12 lg:py-16 text-center">
//           <h2 className="text-2xl lg:text-3xl font-edensor font-medium text-[#0B4D81]">
//             Google Reviews
//           </h2>

//           <div className="mt-8 bg-white border border-gray-200 rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
//             <img
//               src="/Images/Google.png"
//               alt="Google"
//               className="w-36 h-auto object-contain"
//             />

//             <div className="hidden sm:block h-16 w-px bg-gray-200" />

//             <div className="text-center sm:text-left">
//               <p className="text-sm text-gray-500">Google Rating</p>
//               <div className="flex items-center justify-center sm:justify-start gap-2">
//                 <span className="text-3xl font-medium text-[#444444]">4.8</span>
//                 <span className="text-[#FBBC04] text-2xl tracking-[-3px]">
//                   ★★★★★
//                 </span>
//               </div>
//             </div>

//             <div className="hidden sm:block h-16 w-px bg-gray-200" />

//             <div className="text-center sm:text-left">
//               <span className="text-3xl font-medium text-[#444444]">10+</span>
//               <p className="text-sm text-gray-500">Google Reviews</p>
//             </div>
//           </div>

//           <a
//             href="https://www.google.com/search?q=himalayas+Craft+Nepal"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block mt-6 px-7 py-3 bg-[#bb2821] text-white rounded font-semibold hover:bg-[#a0201a] transition"
//           >
//             Read our reviews on Google
//           </a>
//         </div>
//       </section>
//     </div>
//   );
// }

import React, { useRef, useState } from "react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";

// TODO: replace with your real Etsy shop reviews link
const ETSY_REVIEWS_URL = "https://www.etsy.com/shop/HimalayasCrafts#reviews";
const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=himalayas+Craft+Nepal";

const testimonials = [
  {
    name: "Florenc",
    text: "I am really happy for having chosen this shop. Anu was very helpful and kind. I really appreciate his gesture, in addition to my order, there was a rice paper postcard with Buddha's eyes. Beautiful thought and gratitude for his customers. Thanks from Italy",
    avatar:
      "https://i.etsystatic.com/iusa/c5eefa/112508488/iusa_75x75.112508488_lwyo.jpg?version=0",
  },
  {
    name: "Stephanie",
    text: "I OG picked this seller because they were in the states. The item did end up shipping from Nepal, but the seller reimbursed me the tariff cost. The seller sent me a video of the bowls before shipping to ensure I was happy with them. They are resonant, lovely & a LOT lighter than my larger set of bowls. Im happy to have something easier to travel with",
    avatar:
      "https://i.etsystatic.com/iusa/39215f/31070493/iusa_75x75.31070493_t5hd.jpg?version=0",
  },
  {
    name: "Farah",
    text: "I recently purchased cymbals from Nepal, and I am absolutely thrilled with them! The craftsmanship is exceptional, and you can truly feel the care and tradition that goes into each pair. The sound is rich, resonant, and beautifully balanced, making them perfect for both spiritual and musical purposes. They’ve become a cherished part of my collection, and I can tell they’ll last for many years to come. I highly recommend these cymbals to anyone looking for high-quality, authentic instruments with a deep connection to Nepali craftsmanship. A truly wonderful purchase!",
    avatar:
      "https://i.etsystatic.com/iusa/84dfa3/95684875/iusa_75x75.95684875_pui3.jpg?version=0",
  },
  {
    name: "Etsy Buyer",
    text: "I always told myself that I will get one when I have my own house, it took me a while to choose one and I’m so happy I went with this prayer wheel and this seller! It is absolutely beautiful, it came securely packaged and wrapped in a shiny red gift paper like a Christmas gift! Shipping was fast and seller included DHL tracking number. I placed it by my front door, that way it will remind me to say a prayer before leaving the house and to express gratitude for the blessings of my life and of very own home upon returning to it! Thank you so very much 🙏🏻🥰😁",
    avatar:
      "https://i.etsystatic.com/iusa/84dfa3/95684875/iusa_75x75.95684875_pui3.jpg?version=0",
  },
  {
    name: "Alicja",
    text: "Amazing transaction, professional service. Helpful. Easy. My singing bowl sounds incredibly good 👍 Highly recommend. Will buy again Love and Light",
    avatar:
      "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
  },
  {
    name: "Lynn",
    text: "Outstanding quality and quick response on my order!",
    avatar:
      "https://i.etsystatic.com/iusa/fd334c/29803078/iusa_75x75.29803078_9hvt.jpg?version=0",
  },
  {
    name: "Melissa",
    text: "This was a lovely seller who even included a personal note in the shipment. The singing bowls are beautiful and sound amazing. I highly recommend both the bowls and the seller.",
    avatar:
      "https://i.etsystatic.com/site-assets/images/avatars/default_avatar.png?width=75",
  },
  {
    name: "Etsy Buyer",
    text: "Good quality and the case it comes with is so helpful",
    avatar:
      "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
  },
  {
    name: "Emily",
    text: "We are thrilled with this beautiful treasure. THANK YOU!!",
    avatar:
      "https://i.etsystatic.com/iusa/c05b98/104937261/iusa_75x75.104937261_92us.jpg?version=0",
  },
  {
    name: "Natalisa",
    text: "Absolutely beautiful piece made with love from Nepal🥰 The sound is incredible, very grateful",
    avatar:
      "https://i.etsystatic.com/iusa/d214e8/117676858/iusa_75x75.117676858_bodh.jpg?version=0",
  },
  {
    name: "Bianca",
    text: "5 out of 5 stars. Lovely transaction overall. Very quick shipping coming from Nepal. Kind and efficient communication from shop owner. High quality instrument and accessories, and responsibly packed. Definitely go with this seller!",
    avatar:
      "https://transplant.org.au/wp-content/uploads/2018/06/James-avatar-for-website.png",
  },
  {
    name: "Megan",
    text: "Easy company to work with - will definitely purchase more instruments in the future",
    avatar:
      "https://i.etsystatic.com/iusa/b3a16c/8453571/iusa_75x75.8453571.jpg?version=0",
  },
  {
    name: "Ana",
    text: "नमस्ते from Canada! What a pleasant experience! It makes me happy to have contributed and supported the local artisans of this wonderful, highly spiritual community! Your happiness is my happiness!",
    avatar:
      "https://i.etsystatic.com/iusa/52ef72/103981859/iusa_75x75.103981859_2ppm.jpg?version=0",
  },
];

// Shows the photo; falls back to an initial if the image fails to load
function Avatar({ name, src }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-12 h-12 shrink-0 rounded-full bg-[#0B4D81] text-white flex items-center justify-center font-medium">
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-12 h-12 shrink-0 rounded-full object-cover"
    />
  );
}

function Stars() {
  return (
    <div
      className="text-[#FBBC04] text-lg tracking-[2px] leading-none"
      aria-label="5 out of 5 stars"
    >
      ★★★★★
    </div>
  );
}

// Wide, short card: long reviews are trimmed to a few lines with "Read more"
function ReviewCard({ t }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = t.text.length > 230;

  return (
    <figure className="snap-start shrink-0 w-[92%] sm:w-[85%] lg:w-[calc(50%-12px)] flex flex-col bg-white border-4 border-gray-200 rounded px-6 py-4">
      <blockquote
        className={`text-sm lg:text-[15px] leading-6 text-[#555555] ${
          isLong && !expanded ? "line-clamp-4" : ""
        }`}
      >
        {t.text}
      </blockquote>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="self-start mt-1 text-sm font-medium text-[#bb2821] hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      <div className="mt-2">
        <Stars />
      </div>

      <figcaption className="mt-auto pt-3 border-t border-gray-100 flex items-center gap-3">
        <Avatar name={t.name} src={t.avatar} />
        <span className="font-medium text-[#0B4D81]">{t.name}</span>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsPage() {
  const sliderRef = useRef(null);

  // Scroll by roughly one card (or a full view on small screens)
  const slide = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = card ? card.offsetWidth + 24 : el.clientWidth;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-poppins">
      {/* ============ HEADER ============ */}
      <section className="bg-[#0B4D81]">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12 lg:px-20 py-14 lg:py-20 text-center">
          <p className="text-xs tracking-[3px] uppercase text-white/70">
            Customer Reviews
          </p>
          <span className="text-[#FBBC04] text-2xl tracking-[-3px]">★★★★★</span>
          <h1 className="mt-3 text-3xl md:text-5xl text-white font-edensor font-medium leading-tight">
            You are the center of our universe
          </h1>
          <p className="mt-4 text-white/80 text-sm lg:text-base max-w-2xl mx-auto leading-7">
            Words from the people who have brought our singing bowls and
            handcrafted pieces into their homes.
          </p>
        </div>
      </section>

      {/* ============ TESTIMONIALS SLIDER ============ */}
      <section className="max-w-[1300px] mx-auto px-6 md:px-12 lg:px-20 py-12 lg:py-16">
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t, index) => (
            <ReviewCard key={index} t={t} />
          ))}
        </div>

        {/* Slider controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous reviews"
            onClick={() => slide(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#bb2821]/40 text-[#bb2821] text-2xl hover:bg-[#bb2821] hover:text-white transition"
          >
            <GrFormPrevious />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            onClick={() => slide(1)}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#bb2821]/40 text-[#bb2821] text-2xl hover:bg-[#bb2821] hover:text-white transition"
          >
            <GrFormNext />
          </button>
        </div>
      </section>

      {/* ============ GOOGLE REVIEWS ============ */}
      <section className="bg-[#F5F9FD]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 py-12 lg:py-16 text-center">
          <h2 className="text-2xl lg:text-3xl font-edensor font-medium text-[#0B4D81]">
            Google Reviews
          </h2>

          <div className="mt-8 bg-white border border-gray-200 rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <img
              src="/Images/Google.png"
              alt="Google"
              className="w-36 h-auto object-contain"
            />

            <div className="hidden sm:block h-16 w-px bg-gray-200" />

            <div className="text-center sm:text-left">
              <p className="text-sm text-gray-500">Google Rating</p>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-3xl font-medium text-[#444444]">4.8</span>
                <span className="text-[#FBBC04] text-2xl tracking-[-3px]">
                  ★★★★★
                </span>
              </div>
            </div>

            <div className="hidden sm:block h-16 w-px bg-gray-200" />

            <div className="text-center sm:text-left">
              <span className="text-3xl font-medium text-[#444444]">10+</span>
              <p className="text-sm text-gray-500">Google Reviews</p>
            </div>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-7 py-3 bg-[#bb2821] text-white rounded font-semibold hover:bg-[#a0201a] transition"
          >
            Read our reviews on Google
          </a>
        </div>
      </section>

      {/* ============ ETSY REVIEWS ============ */}
      <section className="bg-white">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 py-12 lg:py-16 text-center">
          <h2 className="text-2xl lg:text-3xl font-edensor font-medium text-[#0B4D81]">
            Etsy Reviews
          </h2>

          <div className="mt-8 bg-white border border-gray-200 rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {/* Text wordmark; swap for <img src="/Images/Etsy.png" /> if you have the logo */}
            <span className="w-36 text-center text-5xl font-edensor font-semibold text-[#F1641E]">
              Etsy
            </span>

            <div className="hidden sm:block h-16 w-px bg-gray-200" />

            <p className="max-w-xs text-sm lg:text-base leading-7 text-[#606060] text-center sm:text-left">
              Many of the reviews above come from buyers on our Etsy shop. Read
              them all, and see our full range, there.
            </p>
          </div>

          <a
            href={ETSY_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-7 py-3 bg-[#bb2821] text-white rounded font-semibold hover:bg-[#a0201a] transition"
          >
            Read our reviews on Etsy
          </a>
        </div>
      </section>
    </div>
  );
}
