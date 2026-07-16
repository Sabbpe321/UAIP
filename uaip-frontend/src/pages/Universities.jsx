import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch, FiMapPin } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge } from "../components/UI";
import { universities, countries } from "../data/content";

export default function Universities() {
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");

  const filtered = universities.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.shortName.toLowerCase().includes(search.toLowerCase());
    const matchesCountry = countryFilter === "all" || u.country === countryFilter;
    return matchesSearch && matchesCountry;
  });

  return (
    <>
      <PageHero
        title="Our Partner Universities"
        subtitle="14 trusted university partners across 8 countries. Direct partnerships ensuring authentic admissions."
        image="https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Universities" }]}
        badge="14 Partner Universities"
      />

      <Section>
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-3xl mx-auto">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search universities..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="px-5 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Countries</option>
            {countries.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((u, i) => (
            <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card to={`/universities/${u.slug}`} className="h-full">
                <div className="relative h-48 overflow-hidden">
                  <img src={u.banner} alt={u.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3"><Badge color="accent">{u.countryName}</Badge></div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">{u.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{u.overview}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1 text-gray-500"><FiMapPin /> {u.countryName}</div>
                    <div className="text-gray-500">Est. {u.established}</div>
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-primary-600 font-semibold text-sm">{u.tuitionFees}</span>
                    <span className="text-primary-600 text-sm font-semibold flex items-center gap-1">View <FiArrowRight /></span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-gray-500 py-10">No universities found. Try a different search or filter.</p>}
      </Section>

      <CTASection />
    </>
  );
}
