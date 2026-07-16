import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge } from "../components/UI";
import { domesticNav, universities, courses } from "../data/content";

const domesticUniversities = universities.filter((u) => u.country === "india");

export default function Domestic() {
  return (
    <>
      <PageHero
        title="Domestic Education"
        subtitle="Study at top Indian universities with affordable fees, scholarships and strong industry placements."
        image="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Domestic" }]}
        badge="Study in India"
      />

      {/* Quick Nav */}
      <div className="bg-primary-600 text-white py-4 sticky top-16 z-30 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 min-w-max">
          {domesticNav.map((n) => (
            <Link key={n.path} to={n.path} className="px-4 py-1.5 rounded-full text-sm font-medium hover:bg-white/20 whitespace-nowrap transition-colors">
              {n.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Badge>Overview</Badge>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mt-4">Why Study in India?</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              India offers world-class education at a fraction of international costs. With premier institutions, diverse programs and a booming job market, India is an excellent choice for higher education.
            </p>
            <ul className="mt-6 space-y-3">
              {["Affordable tuition and living costs", "Premier institutions like IITs, IIMs, NITs", "English-medium instruction everywhere", "Diverse culture and vibrant student life", "Strong industry connections for placements", "Government and merit scholarships available"].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <FiCheck className="text-green-500 mt-1 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/book-counselling" className="btn-primary mt-6">Start Free Counselling <FiArrowRight /></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg" alt="India campus" className="rounded-2xl shadow-xl w-full h-96 object-cover" />
          </motion.div>
        </div>
      </Section>

      {/* Partner Universities */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Partner Universities" title="Indian Universities We Work With" subtitle="Direct partnerships with trusted institutions across India." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domesticUniversities.map((u, i) => (
            <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card to={`/universities/${u.slug}`} className="h-full">
                <div className="h-44 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" /></div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">{u.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{u.overview}</p>
                  <div className="mt-3 flex justify-between items-center text-sm">
                    <span className="text-primary-600 font-semibold">{u.tuitionFees}</span>
                    <span className="text-primary-600 flex items-center gap-1">View <FiArrowRight /></span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Quick Facts Grid */}
      <Section>
        <SectionTitle eyebrow="At a Glance" title="Domestic Education Quick Facts" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🎓", label: "Partner Universities", value: `${domesticUniversities.length}+` },
            { icon: "💰", label: "Annual Tuition", value: "₹30K–₹2.5L" },
            { icon: "🏠", label: "Monthly Living", value: "₹8K–₹20K" },
            { icon: "📅", label: "Intakes", value: "July & Jan" },
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-800 border border-gray-100 dark:border-gray-700">
              <div className="text-4xl mb-2">{f.icon}</div>
              <div className="text-xl font-bold text-primary-600">{f.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{f.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Courses */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Programs" title="Popular Courses in India" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {courses.slice(0, 6).map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
              <Link to={`/courses/${c.slug}`} className="block bg-white dark:bg-gray-800 rounded-2xl p-5 text-center card-hover border border-gray-100 dark:border-gray-700 h-full">
                <div className="text-4xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{c.name}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection title="Ready to Study in India?" subtitle="Get expert guidance on admissions, scholarships and the right university." />
    </>
  );
}
