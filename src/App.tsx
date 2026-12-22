import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";

import { ScrollToTop } from "@/components/ScrollToTop";
import RouteSeo from "@/components/RouteSeo";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";

const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));

const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CustomOrder = lazy(() => import("./pages/CustomOrder"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Returns = lazy(() => import("./pages/Returns"));
const Delivery = lazy(() => import("./pages/Delivery"));
const CandleCare = lazy(() => import("./pages/CandleCare"));
const WhyBeeswax = lazy(() => import("./pages/WhyBeeswax"));
const Terms = lazy(() => import("./pages/Terms"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Collection = lazy(() => import("./pages/Collection"));
const Collections = lazy(() => import("./pages/Collections"));
const CatalogProductDetail = lazy(() => import("./pages/CatalogProductDetail"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Account = lazy(() => import("./pages/Account"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const queryClient = new QueryClient();

function AppContent() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSeo />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pages/home" element={<Navigate to="/" replace />} />
          <Route path="/pages/about" element={<About />} />
          <Route path="/pages/products" element={<Products />} />
          <Route path="/pages/cart" element={<Cart />} />
          <Route path="/pages/checkout" element={<Checkout />} />
          <Route path="/pages/checkout/success" element={<CheckoutSuccess />} />

          <Route path="/pages/blog" element={<Blog />} />
          <Route path="/pages/blog/:id" element={<BlogPost />} />
          <Route path="/pages/custom-order" element={<CustomOrder />} />
          <Route path="/pages/faq" element={<FAQ />} />
          <Route path="/pages/returns" element={<Returns />} />
          <Route path="/pages/delivery" element={<Delivery />} />
          <Route path="/pages/candle-care" element={<CandleCare />} />
          <Route path="/pages/why-beeswax" element={<WhyBeeswax />} />
          <Route path="/pages/terms" element={<Terms />} />
          <Route path="/pages/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/pages/cookie-policy" element={<CookiePolicy />} />
          <Route path="/pages/contact" element={<Contact />} />
          <Route path="/pages/collections" element={<Collections />} />
          <Route path="/pages/collections/:handle" element={<CatalogProductDetail />} />
          <Route path="/collections/:handle" element={<Collection />} />
          <Route path="/pages/login" element={<Login />} />
          <Route path="/pages/register" element={<Register />} />
           <Route path="/pages/account" element={<Account />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AppContent />
        </TooltipProvider>
      </LanguageProvider>
    </AuthProvider>
  </QueryClientProvider>
);


export default App;
