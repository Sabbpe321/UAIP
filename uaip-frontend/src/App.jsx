import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWidgets from "./components/FloatingWidgets";
import Home from "./pages/Home";
import About from "./pages/About";
import Domestic from "./pages/Domestic";
import International from "./pages/International";
import Countries from "./pages/Countries";
import CountryDetail from "./pages/CountryDetail";
import Universities from "./pages/Universities";
import UniversityDetail from "./pages/UniversityDetail";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Scholarships from "./pages/Scholarships";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import AdmissionProcess from "./pages/AdmissionProcess";
import StudentSupport from "./pages/StudentSupport";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import BookCounselling from "./pages/BookCounselling";
import Apply from "./pages/Apply";
import NotFound from "./pages/NotFound";
import DomesticSub from "./pages/DomesticSub";
import InternationalSub from "./pages/InternationalSub";
import Login from "./pages/Login";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/domestic" element={<Domestic />} />
          <Route path="/domestic/:section" element={<DomesticSub />} />
          <Route path="/international" element={<International />} />
          <Route path="/international/:section" element={<InternationalSub />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/countries/:slug" element={<CountryDetail />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:slug" element={<UniversityDetail />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/admission-process" element={<AdmissionProcess />} />
          <Route path="/student-support" element={<StudentSupport />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-counselling" element={<BookCounselling />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
        <FloatingWidgets />
      </div>
    </BrowserRouter>
  );
}
