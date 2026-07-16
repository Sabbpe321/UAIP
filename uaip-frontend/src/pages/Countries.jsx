import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection } from "../components/UI";
import { countries } from "../data/content";

export default function Countries() {
  const [search, setSearch] = useState("");
  const filtered = countries.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <PageHero
        title="Study Across 8 Countries"
        subtitle="Explore detailed information about each destination — from tuition to visa to career opportunities."
        image="https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Countries" }]}
        badge="Global Destinations"
      />

      <Section>
        <div className="flex justify-center mb-8">
          <div className="relative max-w-md w-full">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search countries..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={`/countries/${c.slug}`} className="group block bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 card-hover h-full">
                <div className="relative h-52 overflow-hidden">
                  <img src={c.heroImage} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                    <span className="text-3xl">{c.flag}</span>
                    <span className="font-display font-bold text-xl">{c.name}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{c.overview}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                      <div className="text-gray-400">Tuition</div>
                      <div className="font-semibold text-gray-700 dark:text-gray-300 truncate">{c.tuitionFees}</div>
                    </div>
                    <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                      <div className="text-gray-400">Living</div>
                      <div className="font-semibold text-gray-700 dark:text-gray-300 truncate">{c.livingCost}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore {c.name} <FiArrowRight />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-gray-500 py-10">No countries found. Try a different search.</p>}
      </Section>

      <CTASection />
    </>
  );
}
