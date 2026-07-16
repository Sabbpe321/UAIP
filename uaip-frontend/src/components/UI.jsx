import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Section({ children, className = "", id = "" }) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${center ? "text-center" : ""}`}
    >
      {eyebrow && <span className="inline-block text-accent-500 font-semibold text-sm uppercase tracking-wider mb-2">{eyebrow}</span>}
      <h2 className={`text-3xl md:text-4xl font-display font-bold leading-tight ${light ? "text-white" : "text-gray-900 dark:text-white"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-lg ${light ? "text-gray-300" : "text-gray-600 dark:text-gray-400"} max-w-2xl ${center ? "mx-auto" : ""}`}>{subtitle}</p>}
    </motion.div>
  );
}

export function Card({ children, className = "", to, onClick, motionProps }) {
  const Comp = to ? Link : "div";
  const props = to ? { to } : onClick ? { onClick, role: "button" } : {};
  const content = (
    <Comp {...props} className={`block bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 card-hover ${className}`}>
      {children}
    </Comp>
  );
  if (motionProps) {
    return <motion.div {...motionProps}>{content}</motion.div>;
  }
  return content;
}

export function Badge({ children, color = "primary" }) {
  const colors = {
    primary: "bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300",
    accent: "bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300",
    success: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
    gray: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  };
  return <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${colors[color]}`}>{children}</span>;
}

export function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 flex-wrap">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="text-gray-300">/</span>}
          {item.path ? (
            <Link to={item.path} className="hover:text-primary-600">{item.label}</Link>
          ) : (
            <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ title, subtitle, image, breadcrumb, badge }) {
  return (
    <div className="relative overflow-hidden bg-gray-900">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 via-primary-800/30 to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {badge && <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500 text-white text-sm font-semibold mb-4">{badge}</span>}
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight max-w-3xl">{title}</h1>
          {subtitle && <p className="mt-4 text-lg text-gray-200 max-w-2xl">{subtitle}</p>}
          {breadcrumb && <div className="mt-6"><Breadcrumb items={breadcrumb} /></div>}
        </motion.div>
      </div>
    </div>
  );
}

export function StatCounter({ value, suffix = "", label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="text-3xl md:text-4xl font-display font-bold text-primary-600">
        {value.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{label}</div>
    </motion.div>
  );
}

export function CTASection({ title = "Ready to Start Your Journey?", subtitle = "Book a free counselling session with our expert advisors today." }) {
  return (
    <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-600 relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern"></div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display font-bold text-white">{title}</motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-3 text-primary-100 text-lg">{subtitle}</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link to="/book-counselling" className="btn-accent">Start Free Counselling</Link>
          <Link to="/contact" className="btn-outline" style={{ borderColor: "white", color: "white" }}>Contact Us</Link>
        </motion.div>
      </div>
    </section>
  );
}

export function EmptyState({ message = "More details coming soon. Contact us for information." }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-10 text-center my-8">
      <div className="text-4xl mb-3">📬</div>
      <p className="text-gray-600 dark:text-gray-400">{message}</p>
      <Link to="/contact" className="inline-flex mt-4 btn-primary">Contact for Details</Link>
    </div>
  );
}
