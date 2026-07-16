import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiDollarSign, FiUsers, FiTrendingUp } from "react-icons/fi";
import { Section, SectionTitle, PageHero, CTASection, Badge } from "../components/UI";
import { scholarships } from "../data/content";

const types = ["All", "Government", "University", "Merit", "Need-Based", "Loan"];

export default function Scholarships() {
  const [type, setType] = useState("All");
  const filtered = type === "All" ? scholarships : scholarships.filter((s) => s.type === type || (type === "Merit" && s.type === "University"));

  return (
    <>
      <PageHero
        title="Scholarships & Financial Aid"
        subtitle="Funding your education through government, university and need-based scholarships."
        image="https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Scholarships" }]}
        badge="Financial Support"
      />

      {/* Types overview */}
      <Section>
        <SectionTitle eyebrow="Funding Options" title="Types of Scholarships" subtitle="Explore various financial aid options to fund your global education." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: FiAward, title: "Government Scholarships", desc: "Central and state government schemes for Indian and international students.", color: "bg-primary-600" },
            { icon: FiUsers, title: "University Scholarships", desc: "Merit-based scholarships offered directly by partner universities.", color: "bg-accent-500" },
            { icon: FiTrendingUp, title: "Merit Scholarships", desc: "Rewards for academic excellence, sports and extracurricular achievements.", color: "bg-green-600" },
            { icon: FiDollarSign, title: "Need-Based Aid", desc: "Financial support for students from economically weaker sections.", color: "bg-purple-600" },
            { icon: FiDollarSign, title: "Education Loans", desc: "Bank loans at preferential rates with flexible repayment options.", color: "bg-blue-600" },
            { icon: FiAward, title: "Financial Assistance", desc: "Combined support packages tailored to individual student needs.", color: "bg-orange-600" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
              <div className={`w-12 h-12 rounded-xl ${item.color} text-white flex items-center justify-center mb-4`}><item.icon size={22} /></div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Scholarships list */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Available Scholarships" title="Apply for Funding" />
        <div className="flex gap-2 overflow-x-auto mb-8 justify-center flex-wrap">
          {types.map((t) => (
            <button key={t} onClick={() => setType(t)} className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${type === t ? "bg-primary-600 text-white" : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-100"}`}>{t}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
              <Badge color={s.type === "Government" ? "primary" : s.type === "Loan" ? "gray" : "accent"}>{s.type}</Badge>
              <h3 className="font-display font-bold text-gray-900 dark:text-white mt-3">{s.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{s.desc}</p>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Amount</span><span className="font-bold text-primary-600">{s.amount}</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-500">Eligibility</span><span className="text-gray-700 dark:text-gray-300 text-right text-xs">{s.eligibility}</span>
                </div>
              </div>
              <Link to="/apply" className="mt-4 btn-primary w-full justify-center text-sm" style={{ padding: "8px 20px" }}>Apply Now <FiArrowRight /></Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection title="Need Help Finding Scholarships?" subtitle="Our counsellors will identify the best funding options for your profile." />
    </>
  );
}
