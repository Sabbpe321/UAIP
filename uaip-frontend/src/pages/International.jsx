import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiGlobe } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge } from "../components/UI";
import { internationalNav, countries, universities, courses } from "../data/content";
import studyAbroadImg from "../assests/StudyAbroad.jpeg";
import thailandImg from "../assests/thailand.jpg.jpeg";
import singaporeImg from "../assests/Singapore.avif";
import moscowImg from "../assests/moscow russia.avif";
import usaImg from "../assests/usa.jpg.jpeg";
import uaeImg from "../assests/uae.jpg.jpeg";
import chinaImg from "../assests/china.jpg.jpeg";
import switzerlandImg from "../assests/switzerland.webp";
import cyprusImg from "../assests/Cyprus.webp";
import netherlandsImg from "../assests/Netherlands.jpg";
import georgiaImg from "../assests/Georgia.jpg";
import greeceImg from "../assests/Greece.jpg";
import mongoliaImg from "../assests/Mongolia.jpg";
import stVincentImg from "../assests/St. Vincent and the Grenadines.jpg";
import mauritiusImg from "../assests/Mauritius.webp";

const countryImages = {
  thailand: thailandImg,
  singapore: singaporeImg,
  moscow: moscowImg,
  usa: usaImg,
  uae: uaeImg,
  china: chinaImg,
  switzerland: switzerlandImg,
  cyprus: cyprusImg,
  netherlands: netherlandsImg,
  georgia: georgiaImg,
  greece: greeceImg,
  "st-vincent": stVincentImg,
  mongolia: mongoliaImg,
  mauritius: mauritiusImg,
};

const intlUniversities = universities.filter((u) => u.country !== "india");

export default function International() {
  return (
    <>
      <PageHero
        title="International Education"
        subtitle="Study abroad in 8 countries with world-class universities and global career opportunities."
        image={studyAbroadImg}
        breadcrumb={[{ label: "Home", path: "/" }, { label: "International" }]}
        badge="Study Abroad"
      />

      <div className="bg-accent-600 text-white py-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 min-w-max">
          {internationalNav.map((n) => (
            <Link key={n.path} to={n.path} className="px-4 py-1.5 rounded-full text-sm font-medium hover:bg-white/20 whitespace-nowrap transition-colors">{n.label}</Link>
          ))}
        </div>
      </div>

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Badge color="accent">Overview</Badge>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mt-4">Why Study Abroad?</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              Studying abroad opens doors to global careers, world-class education and life-changing cultural experiences. UAIP makes the journey smooth with end-to-end support.
            </p>
            <ul className="mt-6 space-y-3">
              {["Globally recognised degrees", "Exposure to diverse cultures and ideas", "Access to cutting-edge research and facilities", "Higher earning potential globally", "Pathway to international work and residency", "Build a global professional network"].map((item, i) => (
                <li key={i} className="flex items-start gap-3"><FiCheck className="text-green-500 mt-1 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{item}</span></li>
              ))}
            </ul>
            <Link to="/book-counselling" className="btn-primary mt-6">Start Free Counselling <FiArrowRight /></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <img src={studyAbroadImg} alt="Study abroad" className="rounded-2xl shadow-xl w-full h-96 object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-2xl border border-gray-100 dark:border-gray-700 hidden sm:block">
              <div className="flex items-center gap-3">
                <FiGlobe className="text-primary-600 text-3xl" />
                <div><div className="text-2xl font-bold text-primary-600">8</div><div className="text-xs text-gray-500">Countries</div></div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Countries */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Destinations" title="Choose Your Country" subtitle="Explore detailed information for each of our 8 study-abroad destinations." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {countries.filter((c) => c.slug !== "india").map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={`/countries/${c.slug}`} className="group block relative overflow-hidden rounded-2xl h-48 card-hover">
                <img src={countryImages[c.slug]} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="text-3xl mb-1">{c.flag}</div>
                  <div className="font-display font-bold text-lg">{c.name}</div>
                  <div className="text-xs opacity-80 flex items-center gap-1 mt-1">Explore <FiArrowRight /></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Universities */}
      <Section>
        <SectionTitle eyebrow="Partner Universities" title="International University Partners" subtitle="Direct partnerships across 7 countries." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {intlUniversities.map((u, i) => (
            <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card to={`/universities/${u.slug}`} className="h-full">
                <div className="h-36 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-accent-600">{u.countryName}</span>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mt-1 text-sm leading-tight">{u.name}</h3>
                  <div className="mt-2 text-xs font-semibold text-primary-600 flex items-center gap-1">View <FiArrowRight /></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Popular Programs */}
      <Section className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <SectionTitle eyebrow="Popular Programs" title="Top Courses to Study Abroad" />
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

      <CTASection title="Ready to Study Abroad?" subtitle="Book a free counselling session and explore your global options." />
    </>
  );
}
