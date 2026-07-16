import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowRight, FiCheck, FiMapPin, FiDollarSign, FiHome, FiAward, FiBriefcase } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge, Breadcrumb } from "../components/UI";
import { countries, universities } from "../data/content";

export default function CountryDetail() {
  const { slug } = useParams();
  const country = countries.find((c) => c.slug === slug);
  if (!country) return <Navigate to="/countries" replace />;

  const countryUniversities = universities.filter((u) => country.topUniversities.includes(u.slug));
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <PageHero
        title={`Study in ${country.name}`}
        subtitle={country.overview}
        image={country.heroImage}
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Countries", path: "/countries" }, { label: country.name }]}
        badge={`${country.flag} ${country.name}`}
      />

      {/* Overview */}
      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Badge>Overview</Badge>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mt-4">About {country.name}</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">{country.overview}</p>
          </div>
          <div className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 h-fit">
            <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">Quick Facts</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Tuition</span><span className="font-semibold text-gray-900 dark:text-white">{country.tuitionFees}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Living Cost</span><span className="font-semibold text-gray-900 dark:text-white">{country.livingCost}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Popular Courses</span><span className="font-semibold text-primary-600">{country.popularCourses.length}+</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Universities</span><span className="font-semibold text-primary-600">{country.topUniversities.length}</span></div>
            </div>
            <Link to="/apply" className="btn-primary w-full justify-center mt-6">Apply Now <FiArrowRight /></Link>
          </div>
        </div>
      </Section>

      {/* Why Study Here */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Advantages" title={`Why Study in ${country.name}?`} />
        <div className="grid sm:grid-cols-2 gap-4">
          {country.whyStudy.map((reason, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><FiCheck /></div>
              <p className="text-gray-700 dark:text-gray-300 pt-2">{reason}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Top Universities */}
      {countryUniversities.length > 0 && (
        <Section>
          <SectionTitle eyebrow="Partner Institutions" title={`Top Universities in ${country.name}`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {countryUniversities.map((u, i) => (
              <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card to={`/universities/${u.slug}`} className="h-full">
                  <div className="h-40 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white">{u.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{u.tuitionFees}</p>
                    <div className="mt-3 text-sm font-semibold text-primary-600 flex items-center gap-1">View <FiArrowRight /></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* Popular Courses */}
      <Section className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <SectionTitle eyebrow="Programs" title="Popular Courses" />
        <div className="flex flex-wrap gap-3 justify-center">
          {country.popularCourses.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to="/courses" className="px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 border border-primary-200 dark:border-gray-700 text-primary-600 font-medium text-sm hover:bg-primary-600 hover:text-white transition-all">{c}</Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Fees & Costs */}
      <Section>
        <SectionTitle eyebrow="Financials" title="Tuition & Living Costs" />
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
            <FiDollarSign className="text-3xl text-primary-600 mb-3" />
            <h3 className="font-display font-bold text-gray-900 dark:text-white">Tuition Fees</h3>
            <p className="text-2xl font-bold text-primary-600 mt-2">{country.tuitionFees}</p>
            <p className="text-sm text-gray-500 mt-2">Varies by university and program. Scholarships available.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
            <FiHome className="text-3xl text-accent-500 mb-3" />
            <h3 className="font-display font-bold text-gray-900 dark:text-white">Living Cost</h3>
            <p className="text-2xl font-bold text-accent-600 mt-2">{country.livingCost}</p>
            <p className="text-sm text-gray-500 mt-2">Includes accommodation, food and daily expenses.</p>
          </div>
        </div>
      </Section>

      {/* Scholarships */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Financial Aid" title="Scholarships Available" />
        <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {country.scholarships.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
              <FiAward className="text-2xl text-accent-500 shrink-0" />
              <p className="text-gray-700 dark:text-gray-300 pt-1">{s}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Visa Process */}
      <Section>
        <SectionTitle eyebrow="Immigration" title="Visa Process" />
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-8">
          <FiMapPin className="text-3xl text-accent-400 mb-4" />
          <p className="text-lg leading-relaxed">{country.visaProcess}</p>
          <Link to="/international/visa" className="inline-flex mt-6 btn-accent">Visa Assistance Details <FiArrowRight /></Link>
        </div>
      </Section>

      {/* Career Opportunities */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="After Graduation" title="Career Opportunities" />
        <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {country.careerOpportunities.map((opp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
              <FiBriefcase className="text-2xl text-primary-600 shrink-0 mt-1" />
              <p className="text-gray-700 dark:text-gray-300">{opp}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <SectionTitle eyebrow="Questions" title={`${country.name} FAQs`} />
        <div className="max-w-3xl mx-auto space-y-4">
          {country.faqs.map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full p-5 text-left flex justify-between items-center">
                <span className="font-semibold text-gray-900 dark:text-white">{f.q}</span>
                <span className={`text-primary-600 text-xl transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <motion.div initial={false} animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }} className="overflow-hidden">
                <p className="p-5 pt-0 text-gray-600 dark:text-gray-400 text-sm">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection title={`Ready to Study in ${country.name}?`} subtitle="Book a free counselling session to explore your options." />
    </>
  );
}
