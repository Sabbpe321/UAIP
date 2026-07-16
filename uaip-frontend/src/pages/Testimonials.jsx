import { useState } from "react";
import { motion } from "framer-motion";
import { FiStar, FiPlay, FiVideo } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection } from "../components/UI";
import { testimonials } from "../data/content";

const categories = ["All", "Student Reviews", "Video Testimonials", "Parents Reviews", "Google Reviews", "Success Stories"];

export default function Testimonials() {
  const [category, setCategory] = useState("All");

  return (
    <>
      <PageHero
        title="Testimonials & Success Stories"
        subtitle="Real students, real journeys — hear from those whose global dreams became reality with UAIP."
        image="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Testimonials" }]}
        badge="5,000+ Success Stories"
      />

      {/* Stats */}
      <Section className="pb-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "5,000+", label: "Students Placed" },
            { value: "98%", label: "Recommend Us" },
            { value: "14+", label: "Universities" },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-800 border border-gray-100 dark:border-gray-700">
              <div className="text-2xl md:text-3xl font-display font-bold text-primary-600">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle eyebrow="Reviews" title="What Our Students Say" />
        <div className="flex gap-2 overflow-x-auto mb-8 justify-center flex-wrap">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${category === cat ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"}`}>{cat}</button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 card-hover">
              <div className="flex gap-1 text-accent-500 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => <FiStar key={j} fill="currentColor" size={16} />)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.course}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Video testimonials placeholder */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Video Stories" title="Watch Our Students Share" subtitle="Coming soon — video testimonials from our global student community." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative rounded-2xl overflow-hidden h-56 group cursor-pointer">
              <img src={`https://images.pexels.com/photos/${[220453, 415829, 1222271][i - 1]}/pexels-photo-${[220453, 415829, 1222271][i - 1]}.jpeg`} alt="Student" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiPlay className="text-primary-600 ml-1" size={24} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <FiVideo /> <span className="text-sm font-semibold">Student Story {i}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection title="Be Our Next Success Story" subtitle="Join 5,000+ students who achieved their global education dreams with UAIP." />
    </>
  );
}
