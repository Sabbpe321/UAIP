import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection } from "../components/UI";
import { studentSupport } from "../data/content";

export default function StudentSupport() {
  return (
    <>
      <PageHero
        title="Student Support"
        subtitle="Comprehensive support throughout your studies — from visa to bank accounts to career guidance."
        image="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Student Support" }]}
        badge="10 Support Services"
      />

      <Section>
        <SectionTitle eyebrow="Ongoing Care" title="We're With You Every Step" subtitle="Our support doesn't end when you board your flight. We're here throughout your studies." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-4 gap-5">
          {studentSupport.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-700 dark:to-gray-700 flex items-center justify-center text-3xl mb-4">{s.icon}</div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">{s.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold">24/7 Student Helpline</h2>
            <p className="mt-3 text-primary-100">Our support team is available round the clock for emergencies, queries and guidance. You're never alone when you study with UAIP.</p>
            <Link to="/contact" className="btn-accent mt-6">Contact Support <FiArrowRight /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-6 text-center"><div className="text-3xl font-bold">24/7</div><div className="text-sm text-primary-100">Availability</div></div>
            <div className="glass rounded-2xl p-6 text-center"><div className="text-3xl font-bold">10+</div><div className="text-sm text-primary-100">Support Services</div></div>
            <div className="glass rounded-2xl p-6 text-center"><div className="text-3xl font-bold">8</div><div className="text-sm text-primary-100">Countries Covered</div></div>
            <div className="glass rounded-2xl p-6 text-center"><div className="text-3xl font-bold">100%</div><div className="text-sm text-primary-100">Dedicated Care</div></div>
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
