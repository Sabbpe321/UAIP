import { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiPlus } from "react-icons/fi";
import { Section, PageHero, CTASection } from "../components/UI";
import { faqs } from "../data/content";

export default function FAQ() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(-1);

  const filtered = faqs.filter((f) => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

  const categories = [
    { name: "General", icon: "❓", count: 4 },
    { name: "Admissions", icon: "📝", count: 3 },
    { name: "Visa & Travel", icon: "🛂", count: 2 },
    { name: "Fees & Scholarships", icon: "💰", count: 3 },
  ];

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about studying in India and abroad with UAIP."
        image="https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "FAQ" }]}
        badge="Got Questions?"
      />

      <Section>
        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-14 pr-4 py-4 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10">
          {categories.map((cat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-5 text-center border border-gray-100 dark:border-gray-700 card-hover cursor-pointer" onClick={() => setSearch("")}>
              <div className="text-3xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{cat.name}</h3>
              <p className="text-xs text-gray-400">{cat.count} questions</p>
            </motion.div>
          ))}
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {filtered.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full p-5 text-left flex justify-between items-center gap-4"
              >
                <span className="font-semibold text-gray-900 dark:text-white">{faq.q}</span>
                <FiPlus className={`text-primary-600 shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""}`} />
              </button>
              <motion.div initial={false} animate={{ height: openIndex === i ? "auto" : 0, opacity: openIndex === i ? 1 : 0 }} className="overflow-hidden">
                <p className="p-5 pt-0 text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
          {filtered.length === 0 && <p className="text-center text-gray-500 py-10">No questions match your search. Try a different term.</p>}
        </div>

        {/* Still have questions */}
        <div className="max-w-3xl mx-auto mt-12 text-center bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-8">
          <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">Still Have Questions?</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Our counsellors are ready to answer any question you have.</p>
          <a href="/contact" className="btn-primary mt-4 inline-flex">Contact Us</a>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
