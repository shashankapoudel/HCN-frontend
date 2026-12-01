import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Header from "./components/Header";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Orders from "./pages/admin/Orders";
import ProductList from "./pages/admin/ProductList";
import Settings from "./pages/admin/Settings";
import ProductPage from "./pages/ProductPage";
import FAQs from "./pages/FAQs";
import Cart from "./pages/Cart";
import Order from "./pages/OrderUI";
import { useEffect, useState } from "react";
import TrackOrder from "./pages/TrackOrder";
import Contents from "./pages/admin/Contents";
import FaqsAdmin from "./pages/admin/FaqsAdmin";
import BlogsAdmin from "./pages/admin/BlogsAdmin";
import AdminLogin from "./pages/admin/AdminLogin";
import Blogs from "./pages/Blogs";
import SingleProductPage from "./pages/SingleProductPage";
import Story from "./pages/Story";
import OurTeam from "./pages/OurTeam";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";
import TestimonialsPage from "./pages/Testimonials";
import OfferPopUp from "./components/OfferPopUp";
import Gallery from "./pages/GalleryPage";
import RefundPolicy from "./pages/RefundPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsCondition from "./pages/TermsCondition";
import SingingBowl from "./pages/SingingBowl";
import SubcategoryPage from "./pages/SubcategoryPage";
import Wholesale from "./pages/Wholesale";
import ShippingPolicy from "./pages/ShippingPolicy";
import SubSubCategory from "./pages/SubSubCategory";
import SingleBlog from "./pages/SingleBlog";
import FullStory from "./pages/FullStory";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    let sessionId = localStorage.getItem("sessionID");
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem("sessionID", sessionId);
    }
  }, []);

  return (
    <div className="flex flex-col font-poppins min-h-screen  ">
      {!isAdminRoute && <Header />}
      <div className={`flex-grow ${!isAdminRoute ? "pt-36 lg:pt-40" : "pt-0"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about/story" element={<Story />} />
          <Route path="/about/team" element={<OurTeam />} />
          <Route path="/services" element={<Services />} />
          <Route path="/full-story" element={<FullStory />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/policies/refund-policy" element={<RefundPolicy />} />
          <Route path="/policies/private-policy" element={<PrivacyPolicy />} />
          <Route
            path="/policies/terms-condition"
            element={<TermsCondition />}
          />

          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:id" element={<SingleBlog />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />
          <Route path="/trackorder" element={<TrackOrder />} />
          <Route path="/products" element={<Products />} />
          <Route path="/singing-bowls" element={<SingingBowl />} />
          <Route path="/:category/:subcategory" element={<SubcategoryPage />} />
          <Route
            path="/:category/:subcategory/:subsubcategory"
            element={<SubSubCategory />}
          />

          <Route path="/product/:id" element={<SingleProductPage />} />

          <Route
            path="/admin"
            element={
              admin ? (
                <AdminLayout setAdmin={setAdmin} />
              ) : (
                <AdminLogin setAdmin={setAdmin} />
              )
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="productlist" element={<ProductList />} />
            <Route path="settings" element={<Settings />} />
            <Route path="contents" element={<Contents />} />
            <Route path="contents/faqs" element={<FaqsAdmin />} />
            <Route path="contents/blogs" element={<BlogsAdmin />} />
          </Route>
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </div>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <WrapperWithExtras />
    </BrowserRouter>
  );
}

function WrapperWithExtras() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <App />
      {!isAdminRoute && (
        <>
          <OfferPopUp />
          <ScrollToTop />
          <WhatsAppFloatingButton />
        </>
      )}
    </>
  );
}

export default AppWrapper;

// import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
// import "./App.css";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Header from "./components/Header";
// import Products from "./pages/Products";
// import Services from "./pages/Services";
// import Contact from "./pages/Contact";
// import Footer from "./components/Footer";

// import AdminLayout from "./layouts/AdminLayout";
// import Dashboard from "./pages/admin/Dashboard";
// import Orders from "./pages/admin/Orders";
// import ProductList from "./pages/admin/ProductList";
// import Settings from "./pages/admin/Settings";

// import ProductPage from "./pages/ProductPage";
// import FAQs from "./pages/FAQs";
// import Cart from "./pages/Cart";
// import Order from "./pages/OrderUI";
// import { useEffect, useState } from "react";
// import TrackOrder from "./pages/TrackOrder";
// import Contents from "./pages/admin/Contents";
// import FaqsAdmin from "./pages/admin/FaqsAdmin";
// import BlogsAdmin from "./pages/admin/BlogsAdmin";
// import AdminLogin from "./pages/admin/AdminLogin";
// import Blogs from "./pages/Blogs";
// import SingleProductPage from "./pages/SingleProductPage";
// import Story from "./pages/Story";
// import OurTeam from "./pages/OurTeam";
// import ScrollToTop from "./components/ScrollToTop";
// import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";
// import TestimonialsPage from "./pages/Testimonials";
// import OfferPopUp from "./components/OfferPopUp";
// import Gallery from "./pages/GalleryPage";
// import RefundPolicy from "./pages/RefundPolicy";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import TermsCondition from "./pages/TermsCondition";
// import SingingBowl from "./pages/SingingBowl";
// import SubcategoryPage from "./pages/SubcategoryPage";
// import Wholesale from "./pages/Wholesale";
// import ShippingPolicy from "./pages/ShippingPolicy";
// import SubSubCategory from "./pages/SubSubCategory";
// import UnderConstruction from "./pages/UnderConstruction";

// function App() {
//   const location = useLocation();

//   const IS_UNDER_CONSTRUCTION = import.meta.env.VITE_MAINTENANCE === "true";

//   const isAdminRoute = location.pathname.startsWith("/admin");
//   const [admin, setAdmin] = useState(false);

//   useEffect(() => {
//     let sessionId = localStorage.getItem("sessionID");
//     if (!sessionId) {
//       sessionId = `session_${Date.now()}_${Math.random()
//         .toString(36)
//         .substring(2, 9)}`;
//       localStorage.setItem("sessionID", sessionId);
//     }
//   }, []);

//   return (
//     <div className="flex flex-col font-poppins min-h-screen">
//       {!isAdminRoute && !IS_UNDER_CONSTRUCTION && <Header />}

//       <div className={`flex-grow ${!isAdminRoute ? "pt-36 lg:pt-40" : "pt-0"}`}>
//         <Routes>
//           {IS_UNDER_CONSTRUCTION && !isAdminRoute ? (
//             <Route path="*" element={<UnderConstruction />} />
//           ) : (
//             <>
//               <Route path="/" element={<Home />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/gallery" element={<Gallery />} />
//               <Route path="/about/story" element={<Story />} />
//               <Route path="/about/team" element={<OurTeam />} />
//               <Route path="/services" element={<Services />} />
//               <Route path="/wholesale" element={<Wholesale />} />
//               <Route path="/contact" element={<Contact />} />
//               <Route path="/faqs" element={<FAQs />} />
//               <Route
//                 path="/policies/refund-policy"
//                 element={<RefundPolicy />}
//               />
//               <Route
//                 path="/policies/private-policy"
//                 element={<PrivacyPolicy />}
//               />
//               <Route
//                 path="/policies/terms-condition"
//                 element={<TermsCondition />}
//               />
//               <Route path="/shipping-policy" element={<ShippingPolicy />} />
//               <Route path="/blogs" element={<Blogs />} />
//               <Route path="/testimonials" element={<TestimonialsPage />} />
//               <Route path="/cart" element={<Cart />} />
//               <Route path="/order" element={<Order />} />
//               <Route path="/trackorder" element={<TrackOrder />} />
//               <Route path="/singing-bowls" element={<SingingBowl />} />
//               <Route
//                 path="/:category/:subcategory"
//                 element={<SubcategoryPage />}
//               />
//               <Route
//                 path="/:category/:subcategory/:subsubcategory"
//                 element={<SubSubCategory />}
//               />
//               <Route path="/product/:id" element={<SingleProductPage />} />

//               {/* ADMIN ROUTES */}
//               <Route
//                 path="/admin"
//                 element={
//                   admin ? (
//                     <AdminLayout setAdmin={setAdmin} />
//                   ) : (
//                     <AdminLogin setAdmin={setAdmin} />
//                   )
//                 }
//               >
//                 <Route index element={<Dashboard />} />
//                 <Route path="orders" element={<Orders />} />
//                 <Route path="productlist" element={<ProductList />} />
//                 <Route path="settings" element={<Settings />} />
//                 <Route path="contents" element={<Contents />} />
//                 <Route path="contents/faqs" element={<FaqsAdmin />} />
//                 <Route path="contents/blogs" element={<BlogsAdmin />} />
//               </Route>
//             </>
//           )}
//         </Routes>
//       </div>

//       {/* FOOTER (hidden in maintenance mode) */}
//       {!isAdminRoute && !IS_UNDER_CONSTRUCTION && <Footer />}
//     </div>
//   );
// }

// function AppWrapper() {
//   return (
//     <BrowserRouter>
//       <WrapperWithExtras />
//     </BrowserRouter>
//   );
// }

// function WrapperWithExtras() {
//   const location = useLocation();
//   const isAdminRoute = location.pathname.startsWith("/admin");

//   return (
//     <>
//       <App />

//       {/* Extras only when NOT admin */}
//       {!isAdminRoute && (
//         <>
//           <OfferPopUp />
//           <ScrollToTop />
//           <WhatsAppFloatingButton />
//         </>
//       )}
//     </>
//   );
// }

// export default AppWrapper;
