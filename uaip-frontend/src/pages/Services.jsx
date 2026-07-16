import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection } from "../components/UI";
import { services } from "../data/content";

export default function Services() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="End-to-end support from free counselling to post-arrival assistance — we're with you at every step."
        image="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Services" }]}
        badge="Student Services"
      />

      <Section>
        <SectionTitle eyebrow="What We Do" title="Complete Education Support" subtitle="11 dedicated services covering every aspect of your education journey." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={`/services/${s.slug}`} className="group block bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover h-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-700 dark:to-gray-700 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">{s.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">{s.short}</p>
                <div className="mt-4 text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Learn More <FiArrowRight /></div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Process connection */}
      <Section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-display font-bold">All Services Included in Your Journey</h2>
          <p className="mt-3 text-primary-100">Every UAIP student gets access to all our services — no hidden charges, no upsells.</p>
          <Link to="/admission-process" className="btn-accent mt-6">View Admission Process <FiArrowRight /></Link>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
