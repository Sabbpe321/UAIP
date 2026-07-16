import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin, FiClock, FiInstagram, FiLinkedin, FiYoutube, FiArrowRight, FiHeart } from "react-icons/fi";
import Logo from "./Logo";
import { company, navItems, countries, universities, courses } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-display font-bold text-white">Stay Updated on Global Education</h3>
            <p className="text-primary-100 mt-2">Get the latest on admissions, scholarships and study abroad opportunities.</p>
          </div>
          <form className="flex gap-3 w-full lg:w-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 lg:w-72 px-5 py-3 rounded-full text-gray-900 bg-white border-0 focus:outline-none focus:ring-2 focus:ring-accent-400"
            />
            <button type="submit" className="btn-accent whitespace-nowrap">
              Subscribe <FiArrowRight />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo size={48} textClass="text-white" />
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">{company.about.slice(0, 120)}...</p>
            <div className="flex gap-3 mt-5">
              <a href="https://youtube.com/@uaip.ai555?si=V28DFaAgbHycQVRk" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="YouTube"><FiYoutube size={16} /></a>
              <a href="https://www.instagram.com/uaip.ai?igsh=cmExMmhkMXpzbnF1" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Instagram"><FiInstagram size={16} /></a>
              <a href="https://www.linkedin.com/company/117294486/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="LinkedIn"><FiLinkedin size={16} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {navItems.slice(0, 7).map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-accent-400 transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Countries</h4>
            <ul className="space-y-2.5 text-sm">
              {countries.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link to={`/countries/${c.slug}`} className="hover:text-accent-400 transition-colors">{c.flag} {c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Universities */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Universities</h4>
            <ul className="space-y-2.5 text-sm">
              {universities.slice(0, 6).map((u) => (
                <li key={u.slug}>
                  <Link to={`/universities/${u.slug}`} className="hover:text-accent-400 transition-colors">{u.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><FiMapPin className="mt-0.5 shrink-0 text-accent-400" /> {company.address}</li>
              <li className="flex items-center gap-2"><FiPhone className="shrink-0 text-accent-400" /> {company.phone}</li>
              <li className="flex items-center gap-2"><FiMail className="shrink-0 text-accent-400" /> {company.email}</li>
              <li className="flex items-start gap-2"><FiClock className="mt-0.5 shrink-0 text-accent-400" /> {company.hours}</li>
            </ul>
            <Link to="/contact" className="inline-flex mt-4 text-accent-400 font-medium hover:text-accent-300 items-center gap-1 text-sm">
              Get in touch <FiArrowRight />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} UAIP.AI – Universal API Intelligence. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-accent-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent-400">Terms of Service</Link>
            <Link to="/contact" className="hover:text-accent-400">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
