import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown, FiCalendar, FiMoon, FiSun, FiSearch, FiGlobe } from "react-icons/fi";
import Logo from "./Logo";
import { navItems, countries, universities, courses } from "../data/content";

export default function Header({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (path) => location.pathname === path;

  const searchResults = () => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results = [];
    countries.forEach((c) => { if (c.name.toLowerCase().includes(q)) results.push({ name: c.name, path: `/countries/${c.slug}`, type: "Country" }); });
    universities.forEach((u) => { if (u.name.toLowerCase().includes(q)) results.push({ name: u.name, path: `/universities/${u.slug}`, type: "University" }); });
    courses.forEach((c) => { if (c.name.toLowerCase().includes(q)) results.push({ name: c.name, path: `/courses/${c.slug}`, type: "Course" }); });
    navItems.forEach((n) => { if (n.label.toLowerCase().includes(q)) results.push({ name: n.label, path: n.path, type: "Page" }); });
    return results.slice(0, 8);
  };

  const dropdowns = {
    Countries: countries.map((c) => ({ label: c.name, path: `/countries/${c.slug}` })),
    Universities: universities.slice(0, 8).map((u) => ({ label: u.shortName, path: `/universities/${u.slug}` })),
    Courses: courses.slice(0, 8).map((c) => ({ label: c.name, path: `/courses/${c.slug}` })),
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-primary-600 text-white text-xs py-2 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span>📞 +91 63025 27357</span>
            <span>✉️ uaip.ai555@gmail.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon–Sat: 9AM–7PM</span>
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 hover:text-accent-300">
                <FiGlobe /> {lang} <FiChevronDown size={12} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-6 bg-white text-gray-800 rounded-lg shadow-xl py-2 w-20 z-50">
                  {["EN", "हिं", "தமி", "తె"].map((l) => (
                    <button key={l} onClick={() => { setLang(l); setLangOpen(false); }} className="block w-full px-3 py-1.5 hover:bg-gray-100 text-left">{l}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg" : "bg-white dark:bg-gray-900"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 lg:h-18">
          <Link to="/" className="shrink-0">
            <Logo size={scrolled ? 42 : 48} textClass={scrolled ? "text-gray-900 dark:text-white" : "text-gray-900 dark:text-white"} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-0">
            {navItems.slice(0, 10).map((item) => (
              <div key={item.path} className="relative group">
                <Link
                  to={item.path}
                  className={`px-2 py-2 text-[13px] font-medium rounded-lg transition-all flex items-center gap-1 ${isActive(item.path) ? "text-primary-600" : "text-gray-700 dark:text-gray-300 hover:text-primary-600"}`}
                >
                  {item.label}
                  {dropdowns[item.label] && <FiChevronDown size={12} className="transition-transform group-hover:rotate-180" />}
                </Link>
                {dropdowns[item.label] && (
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl py-2 w-56 border border-gray-100 dark:border-gray-700">
                      {dropdowns[item.label].map((sub) => (
                        <Link key={sub.path} to={sub.path} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-700 hover:text-primary-600 transition-colors">
                          {sub.label}
                        </Link>
                      ))}
                      <Link to={item.path} className="block px-4 py-2 text-sm font-semibold text-primary-600 border-t border-gray-100 dark:border-gray-700 mt-1 hover:bg-primary-50">
                        View All →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors" aria-label="Search">
              <FiSearch size={20} />
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors" aria-label="Toggle dark mode">
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
            <Link to="/book-counselling" className="hidden sm:inline-flex btn-accent text-sm" style={{ padding: "8px 18px" }}>
              <FiCalendar size={16} /> Book Counselling
            </Link>
            <button onClick={() => setMobileOpen(true)} className="xl:hidden p-2 text-gray-700 dark:text-gray-300" aria-label="Menu">
              <FiMenu size={24} />
            </button>
          </div>
        </div>

        {/* Search overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="max-w-3xl mx-auto px-4 py-4">
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search universities, countries, courses..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                {searchQuery && (
                  <div className="mt-3 space-y-1">
                    {searchResults().length === 0 ? (
                      <p className="text-sm text-gray-500 py-4 text-center">No results found. Try a different search.</p>
                    ) : (
                      searchResults().map((r) => (
                        <button
                          key={r.path}
                          onClick={() => { navigate(r.path); setSearchOpen(false); setSearchQuery(""); }}
                          className="flex items-center justify-between w-full px-4 py-2.5 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-800 transition-colors text-left"
                        >
                          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{r.name}</span>
                          <span className="text-xs text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{r.type}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white dark:bg-gray-900 xl:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100 dark:border-gray-800">
              <Logo size={42} />
              <button onClick={() => setMobileOpen(false)} className="p-2 text-gray-700 dark:text-gray-300">
                <FiX size={24} />
              </button>
            </div>
            <nav className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(item.path) ? "bg-primary-50 text-primary-600 dark:bg-gray-800" : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/book-counselling" className="block mt-4 btn-accent w-full justify-center">
                <FiCalendar /> Book Counselling
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
