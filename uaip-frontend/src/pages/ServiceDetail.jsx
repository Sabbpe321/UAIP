import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Section, PageHero, CTASection, Badge } from "../components/UI";
import { services } from "../data/content";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  const currentIndex = services.findIndex((s) => s.slug === slug);
  const nextService = services[(currentIndex + 1) % services.length];
  const prevService = services[(currentIndex - 1 + services.length) % services.length];

  const features = service.desc.split(". ").filter(Boolean).slice(0, 4);

  return (
    <>
      <PageHero
        title={service.name}
        subtitle={service.short}
        image="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: service.name }]}
        badge={`${service.icon} UAIP Service`}
      />

      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-700 dark:to-gray-700 flex items-center justify-center text-5xl mb-6">{service.icon}</div>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">{service.name}</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">{service.desc}</p>

            <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mt-8 mb-4">What's Included</h3>
            <div className="space-y-3">
              {features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                  <FiCheck className="text-green-500 mt-1 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{f}.</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <Link to="/book-counselling" className="btn-primary">Get This Service <FiArrowRight /></Link>
              <Link to="/services" className="btn-outline">All Services</Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-display font-bold text-lg">Free Consultation</h3>
              <p className="text-sm text-primary-100 mt-2">Talk to our experts about {service.name.toLowerCase()}.</p>
              <Link to="/book-counselling" className="btn-accent w-full justify-center mt-4">Book Now <FiArrowRight /></Link>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">More Services</h3>
              <Link to={`/services/${prevService.slug}`} className="block py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 border-b border-gray-100 dark:border-gray-700">← {prevService.name}</Link>
              <Link to={`/services/${nextService.slug}`} className="block py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">{nextService.name} →</Link>
            </div>
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
