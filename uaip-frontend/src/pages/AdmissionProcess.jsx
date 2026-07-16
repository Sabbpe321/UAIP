import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowDown } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection } from "../components/UI";
import { admissionSteps } from "../data/content";

export default function AdmissionProcess() {
  return (
    <>
      <PageHero
        title="Admission Process"
        subtitle="A transparent, 7-step journey from your first counselling session to university enrollment."
        image="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Admission Process" }]}
        badge="7-Step Process"
      />

      <Section>
        {/* Desktop timeline */}
        <div className="hidden lg:block relative max-w-5xl mx-auto py-10">
          <div className="absolute left-0 right-0 top-24 h-1 bg-gradient-to-r from-primary-300 via-primary-500 to-accent-500 rounded-full"></div>
          <div className="grid grid-cols-7 gap-2">
            {admissionSteps.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center relative">
                <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold text-xl shadow-xl ring-4 ring-white dark:ring-gray-900">
                  {step.step}
                </div>
                <div className="text-3xl mt-4">{step.icon}</div>
                <h4 className="font-display font-bold text-gray-900 dark:text-white mt-2 text-sm">{step.title}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 px-1">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-accent-400"></div>
            {admissionSteps.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative flex gap-6 mb-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold shrink-0 z-10">{step.step}</div>
                <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2"><span className="text-2xl">{step.icon}</span><h4 className="font-display font-bold text-gray-900 dark:text-white">{step.title}</h4></div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{step.desc}</p>
                  {i < admissionSteps.length - 1 && <FiArrowDown className="text-primary-300 mt-3 ml-auto" />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* What makes it special */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Why Our Process" title="Transparent, Guided, Successful" />
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: "🔍", title: "100% Transparent", desc: "Every step is shared with you. No hidden processes or charges." },
            { icon: "⚡", title: "Fast & Efficient", desc: "Complete process in 2–4 months with parallel applications." },
            { icon: "🛡️", title: "98% Success Rate", desc: "Meticulous documentation and preparation ensures results." },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection title="Start Your Journey Today" subtitle="Book a free counselling session and take the first step." />
    </>
  );
}
