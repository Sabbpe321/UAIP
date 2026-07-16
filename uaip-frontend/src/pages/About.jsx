import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiTarget, FiEye, FiHeart, FiAward, FiUsers, FiGlobe, FiTrendingUp, FiArrowRight } from "react-icons/fi";
import { Section, SectionTitle, PageHero, StatCounter, CTASection, Card, Badge } from "../components/UI";
import { company, stats, team, timeline, universities, countries, testimonials } from "../data/content";

export default function About() {
  return (
    <>
      <PageHero
        title="About UAIP"
        subtitle="Bridging students and world-class universities across continents with transparency and trust."
        image="https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "About" }]}
        badge="Our Story"
      />

      {/* Company Story */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Badge color="accent">Established 2014</Badge>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mt-4">Our Story</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">{company.about}</p>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              What started as a small team helping students find the right college in India has grown into a global network spanning 8 countries and 14+ partner universities. We've placed over 5,000 students in institutions that match their dreams, budgets and career goals.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-primary-50 dark:bg-gray-800"><div className="text-2xl font-bold text-primary-600">10+</div><div className="text-sm text-gray-600 dark:text-gray-400">Years of Experience</div></div>
              <div className="p-4 rounded-xl bg-accent-50 dark:bg-gray-800"><div className="text-2xl font-bold text-accent-600">100%</div><div className="text-sm text-gray-600 dark:text-gray-400">Transparency Promise</div></div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
            <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg" alt="Team" className="rounded-2xl shadow-xl w-full h-64 object-cover" />
            <img src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg" alt="Counselling" className="rounded-2xl shadow-xl w-full h-64 object-cover mt-8" />
            <img src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg" alt="Office" className="rounded-2xl shadow-xl w-full h-64 object-cover -mt-8" />
            <img src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg" alt="Graduation" className="rounded-2xl shadow-xl w-full h-64 object-cover" />
          </motion.div>
        </div>
      </Section>

      {/* Mission Vision */}
      <Section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8">
            <FiTarget className="text-accent-400 text-3xl mb-4" />
            <h3 className="text-2xl font-display font-bold">Our Mission</h3>
            <p className="mt-3 text-gray-200 leading-relaxed">{company.mission}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-8">
            <FiEye className="text-accent-400 text-3xl mb-4" />
            <h3 className="text-2xl font-display font-bold">Our Vision</h3>
            <p className="mt-3 text-gray-200 leading-relaxed">{company.vision}</p>
          </motion.div>
        </div>
      </Section>

      {/* Core Values */}
      <Section>
        <SectionTitle eyebrow="What Drives Us" title="Our Core Values" subtitle="The principles that guide every counselling session and every admission." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {company.values.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center mb-4 font-bold text-lg">{i + 1}</div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">{v.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Statistics */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="By the Numbers" title="Our Impact" subtitle="A decade of building global careers, one student at a time." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 card-hover">
              <StatCounter value={s.value} suffix={s.suffix} label={s.label} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <SectionTitle eyebrow="Our Journey" title="Milestones Over the Years" subtitle="Key moments that shaped UAIP into a global education consultancy." />
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-accent-400 md:-translate-x-1/2"></div>
          {timeline.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className={`relative flex gap-6 mb-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-white dark:ring-gray-900 md:-translate-x-1/2 mt-6"></div>
              <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 card-hover">
                  <span className="text-accent-500 font-bold">{t.year}</span>
                  <h4 className="font-display font-bold text-gray-900 dark:text-white mt-1">{t.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{t.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Meet the Experts" title="Our Leadership Team" subtitle="Experienced professionals dedicated to your success." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 card-hover">
              <img src={m.image} alt={m.name} className="w-full h-64 object-cover" />
              <div className="p-5 text-center">
                <h3 className="font-display font-bold text-gray-900 dark:text-white">{m.name}</h3>
                <p className="text-sm text-primary-600 font-semibold">{m.role}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Student Success */}
      <Section>
        <SectionTitle eyebrow="Student Success" title="Voices of Our Achievers" subtitle="Hear from students whose global dreams became reality with UAIP." />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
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
        <div className="text-center mt-8"><Link to="/testimonials" className="btn-outline">All Testimonials <FiArrowRight /></Link></div>
      </Section>

      <CTASection />
    </>
  );
}
