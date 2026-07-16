import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiStar, FiUsers, FiGlobe, FiAward, FiTrendingUp, FiMapPin } from "react-icons/fi";
import { Section, SectionTitle, Card, CTASection, StatCounter } from "../components/UI";
import { company, countries, universities, courses, testimonials, services, stats, admissionSteps } from "../data/content";
import studyAbroadImg from "../assests/StudyAbroad.jpeg";
import homeImg1 from "../assests/Home Page images 1.jpg.jpeg";
import homeImg2 from "../assests/Home Page images 2.jpg.jpeg";
import homeImg3 from "../assests/Home Page images 3.jpg.jpeg";
import homeImg4 from "../assests/Home Page images 4.jpg.jpeg";
import indiaImg from "../assests/India.jpg.jpeg";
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
  india: indiaImg,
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

const studyCenters = [
  { city: "Bangalore", region: "Karnataka" },
  { city: "Kolkata", region: "West Bengal" },
  { city: "Rajamundry", region: "Andhra Pradesh" },
  { city: "Chennai", region: "Tamil Nadu" },
  { city: "Hyderabad", region: "Telangana" },
  { city: "Vishakapatnam", region: "Andhra Pradesh" },
];

export default function Home() {
  const [showStudyCenters, setShowStudyCenters] = useState(false);
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg" alt="Students" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-primary-700/60"></div>
          {/* World map pattern dots */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20 mb-6">
              <FiStar className="text-accent-400" /> Trusted by 5,000+ Students Worldwide
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-[1.1]">
              Your Domestic And International Education Journey <span className="gradient-text">Starts Here</span>
            </h1>
            <p className="mt-6 text-xl text-gray-200 max-w-xl">
              Study in India or Abroad with trusted university partners. Expert guidance from counselling to enrollment — all under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/book-counselling" className="btn-accent text-base">
                Start Free Counselling <FiArrowRight />
              </Link>
              <Link to="/universities" className="btn-outline text-base" style={{ borderColor: "white", color: "white" }}>
                Explore Universities
              </Link>
              <button
                onClick={() => setShowStudyCenters(!showStudyCenters)}
                className="btn-outline text-base inline-flex items-center gap-2"
                style={{ borderColor: "white", color: "white" }}
              >
                <FiMapPin /> Study Centers
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-white">
              {stats.slice(0, 3).map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold">{s.value.toLocaleString()}{s.suffix}</div>
                  <div className="text-xs text-gray-300">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Study Centers Dropdown */}
            <AnimatePresence>
              {showStudyCenters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 overflow-hidden"
                >
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                      <FiMapPin className="text-accent-400" /> UAIP Partnered Study Centers
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {studyCenters.map((center) => (
                        <div key={center.city} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all group cursor-default">
                          <div className="w-2 h-2 rounded-full bg-accent-400 group-hover:scale-125 transition-transform"></div>
                          <div>
                            <div className="text-sm font-semibold text-white">{center.city}</div>
                            <div className="text-xs text-gray-400">{center.region}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-sm text-gray-300">Visit your nearest study center for personalized guidance and support.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Hero image grid */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={homeImg1} alt="Campus" className="rounded-2xl shadow-2xl w-full h-64 object-cover animate-float" style={{ animationDelay: "0s" }} />
                <img src={homeImg2} alt="Students" className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
              </div>
              <div className="space-y-4 pt-8">
                <img src={homeImg3} alt="Graduation" className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
                <img src={homeImg4} alt="Library" className="rounded-2xl shadow-2xl w-full h-64 object-cover animate-float" style={{ animationDelay: "1.5s" }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* UNIVERSITY MARQUEE */}
      <section className="py-8 bg-primary-900 border-t border-white/10 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...universities, ...universities].map((u, i) => (
            <Link key={`${u.slug}-${i}`} to={`/universities/${u.slug}`} className="inline-flex items-center gap-3 mx-6 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all shrink-0 group">
              <img src={u.banner} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
              <span className="text-sm font-semibold text-white group-hover:text-accent-300 transition-colors">{u.name}</span>
              <span className="text-xs text-gray-400">{u.countryName}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* TOGGLE CARDS */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle eyebrow="Choose Your Path" title="Domestic &amp; International Education" subtitle="Two paths, one destination — a successful career. Select your preferred route below." />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <Link to="/domestic" className="group block relative overflow-hidden rounded-3xl h-72 text-white shadow-2xl hover:shadow-primary-500/30 transition-all hover:-translate-y-2 duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-800"></div>
                <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className="text-4xl mb-2">🇮🇳</div>
                  <h3 className="text-2xl font-display font-bold">Domestic Education</h3>
                  <p className="mt-2 text-primary-100">Study at top Indian universities with affordable fees, scholarships and strong placements.</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-300 group-hover:gap-3 transition-all">
                    Explore Domestic <FiArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <Link to="/international" className="group block relative overflow-hidden rounded-3xl h-72 text-white shadow-2xl hover:shadow-accent-500/30 transition-all hover:-translate-y-2 duration-300">
                <img src={studyAbroadImg} alt="Study Abroad" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className="text-4xl mb-2">🌍</div>
                  <h3 className="text-2xl font-display font-bold">International Education</h3>
                  <p className="mt-2 text-gray-200">Study abroad in 8 countries with world-class universities and global career opportunities.</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-300 group-hover:gap-3 transition-all">
                    Explore International <FiArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-800 border border-gray-100 dark:border-gray-700 card-hover">
                <StatCounter value={s.value} suffix={s.suffix} label={s.label} delay={i * 0.1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Global Destinations" title="Study Across 8 Countries" subtitle="From India to the Caribbean — explore our partner destinations with detailed information." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {countries.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <Link to={`/countries/${c.slug}`} className="group block relative overflow-hidden rounded-2xl h-48 card-hover">
                <img src={countryImages[c.slug]} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="text-3xl mb-1">{c.flag}</div>
                  <div className="font-display font-bold text-lg">{c.name}</div>
                  <div className="text-xs opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1 mt-1">Explore <FiArrowRight /></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* UNIVERSITIES */}
      <Section>
        <SectionTitle eyebrow="Partner Universities" title="14 Trusted University Partners" subtitle="Direct partnerships ensuring authentic admissions and transparent processes." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {universities.slice(0, 8).map((u, i) => (
            <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <Card to={`/universities/${u.slug}`} className="h-full">
                <div className="h-40 overflow-hidden">
                  <img src={u.banner} alt={u.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-accent-600">{u.countryName}</span>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mt-1 text-base leading-tight">{u.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{u.overview}</p>
                  <div className="mt-3 text-sm font-semibold text-primary-600 flex items-center gap-1">View Details <FiArrowRight /></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/universities" className="btn-primary">View All Universities <FiArrowRight /></Link>
        </div>
      </Section>

      {/* COURSES */}
      <Section className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <SectionTitle eyebrow="Popular Programs" title="Find Your Perfect Course" subtitle="From MBBS to AI — explore programs tailored for global careers." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {courses.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.04 }}>
              <Link to={`/courses/${c.slug}`} className="block bg-white dark:bg-gray-800 rounded-2xl p-5 text-center card-hover border border-gray-100 dark:border-gray-700 h-full">
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{c.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{c.duration}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ADMISSION PROCESS PREVIEW */}
      <Section>
        <SectionTitle eyebrow="How It Works" title="Your Journey in 7 Steps" subtitle="A transparent, guided process from first counselling to university enrollment." />
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-accent-400"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {admissionSteps.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="relative text-center">
                <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold text-lg shadow-lg">{step.step}</div>
                <div className="text-2xl mt-3">{step.icon}</div>
                <h4 className="font-semibold text-sm text-gray-900 dark:text-white mt-2">{step.title}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="text-center mt-10">
          <Link to="/admission-process" className="btn-outline">View Full Process <FiArrowRight /></Link>
        </div>
      </Section>

      {/* SERVICES PREVIEW */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="What We Offer" title="End-to-End Student Services" subtitle="From your first question to post-arrival support — we're with you at every step." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.slice(0, 8).map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <Card to={`/services/${s.slug}`} className="h-full p-5">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white">{s.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{s.short}</p>
                <div className="mt-3 text-sm font-semibold text-primary-600 flex items-center gap-1">Learn More <FiArrowRight /></div>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services" className="btn-primary">All Services <FiArrowRight /></Link>
        </div>
      </Section>

      {/* TESTIMONIALS PREVIEW */}
      <Section>
        <SectionTitle eyebrow="Student Voices" title="Success Stories That Inspire" subtitle="Real students, real journeys — hear from those who made it with UAIP." />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex gap-1 text-accent-500 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => <FiStar key={j} fill="currentColor" size={16} />)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <img src={t.image} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm text-gray-900 dark:text-white">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.course}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/testimonials" className="btn-outline">Read More Stories <FiArrowRight /></Link>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
