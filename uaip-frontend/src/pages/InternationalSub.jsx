import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge, EmptyState } from "../components/UI";
import { internationalNav, countries, universities, courses, scholarships } from "../data/content";
import { useState } from "react";

const sectionContent = {
  countries: { title: "International Destinations", subtitle: "Explore all 8 countries we help students study in.", image: "https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg" },
  universities: { title: "International Universities", subtitle: "Our partner universities across the globe.", image: "https://images.pexels.com/photos/3224186/pexels-photo-3224186.jpeg" },
  "popular-courses": { title: "Popular Courses Abroad", subtitle: "Top programs chosen by international students.", image: "https://images.pexels.com/photos/1438117/pexels-photo-1438117.jpeg" },
  "mbbs-abroad": { title: "MBBS Abroad", subtitle: "Affordable, globally recognised medical education.", image: "https://images.pexels.com/photos/2633234/pexels-photo-2633234.jpeg" },
  engineering: { title: "Engineering Abroad", subtitle: "World-class engineering programs with global exposure.", image: "https://images.pexels.com/photos/2280570/pexels-photo-2280570.jpeg" },
  business: { title: "Business & Management Abroad", subtitle: "Build global business acumen with international MBAs.", image: "https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg" },
  masters: { title: "Master's Programs Abroad", subtitle: "Postgraduate degrees from top global universities.", image: "https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg" },
  scholarships: { title: "International Scholarships", subtitle: "Funding your global education.", image: "https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg" },
  visa: { title: "Visa Assistance", subtitle: "Complete student visa support with 98% success.", image: "https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg" },
  accommodation: { title: "Accommodation Abroad", subtitle: "Safe, verified housing in your destination country.", image: "https://images.pexels.com/photos/2466756/pexels-photo-2466756.jpeg" },
  "education-loans": { title: "Education Loans", subtitle: "Financial support for your international education.", image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg" },
};

export default function InternationalSub() {
  const { section } = useParams();
  const content = sectionContent[section];
  if (!content) return <Navigate to="/international" replace />;
  const intlUniversities = universities.filter((u) => u.country !== "india");
  const intlCountries = countries.filter((c) => c.slug !== "india");
  const mbbsUniversities = universities.filter((u) => u.programs.some((p) => p.includes("MBBS") || p.includes("MD") || p.includes("Medicine")));
  const engUniversities = universities.filter((u) => u.programs.some((p) => p.includes("B.Tech") || p.includes("BEng") || p.includes("Engineering") || p.includes("B.Sc Computer") || p.includes("Computer Science")));
  const bizUniversities = universities.filter((u) => u.programs.some((p) => p.includes("MBA") || p.includes("BBA") || p.includes("Business") || p.includes("Management")));

  return (
    <>
      <PageHero title={content.title} subtitle={content.subtitle} image={content.image} breadcrumb={[{ label: "Home", path: "/" }, { label: "International", path: "/international" }, { label: content.title }]} />

      <div className="bg-accent-600 text-white py-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 min-w-max">
          {internationalNav.map((n) => (
            <Link key={n.path} to={n.path} className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${n.path === `/international/${section}` ? "bg-white text-accent-600" : "hover:bg-white/20"}`}>{n.label}</Link>
          ))}
        </div>
      </div>

      <Section>
        {section === "countries" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {intlCountries.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to={`/countries/${c.slug}`} className="group block relative overflow-hidden rounded-2xl h-48 card-hover">
                  <img src={c.heroImage} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-0 p-4 text-white"><div className="text-3xl mb-1">{c.flag}</div><div className="font-display font-bold">{c.name}</div></div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {section === "universities" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {intlUniversities.map((u, i) => (
              <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card to={`/universities/${u.slug}`} className="h-full">
                  <div className="h-44 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                  <div className="p-5">
                    <Badge color="accent">{u.countryName}</Badge>
                    <h3 className="font-display font-bold text-gray-900 dark:text-white mt-2">{u.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{u.overview}</p>
                    <div className="mt-3 text-sm font-semibold text-primary-600 flex items-center gap-1">View Details <FiArrowRight /></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {section === "popular-courses" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {courses.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <Link to={`/courses/${c.slug}`} className="block bg-white dark:bg-gray-800 rounded-2xl p-5 card-hover border border-gray-100 dark:border-gray-700 h-full">
                  <div className="text-4xl mb-2">{c.icon}</div>
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{c.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{c.duration}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {(section === "mbbs-abroad" || section === "engineering" || section === "business") && (
          <>
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">
                  {section === "mbbs-abroad" ? "Pursue MBBS Abroad" : section === "engineering" ? "Engineering Across the Globe" : "Global Business Education"}
                </h2>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  {section === "mbbs-abroad" ? "Study MBBS at WHO-recognised universities in Georgia, Mongolia, Caribbean and more. Affordable fees, English-medium instruction and global licensing eligibility." : section === "engineering" ? "Engineering degrees from top international universities with cutting-edge labs, industry partnerships and global career opportunities." : "MBA and business degrees from international universities building global business leaders with cross-cultural exposure."}
                </p>
                <ul className="mt-4 space-y-2">
                  {(section === "mbbs-abroad" ? ["No donation or capitation", "WHO-recognised degrees", "English-medium instruction", "Eligible for FMGE/NExT/USMLE"] : section === "engineering" ? ["Modern labs and facilities", "Industry-integrated curriculum", "Global internship opportunities", "Post-study work options"] : ["Global corporate network", "Diverse peer cohort", "Specialisations in Finance, Marketing, HR", "Leadership and entrepreneurship focus"]).map((item, i) => (
                    <li key={i} className="flex items-start gap-3"><FiCheck className="text-green-500 mt-1 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{item}</span></li>
                  ))}
                </ul>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <img src={content.image} alt={content.title} className="rounded-2xl shadow-xl w-full h-72 object-cover" />
              </motion.div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(section === "mbbs-abroad" ? mbbsUniversities : section === "engineering" ? engUniversities : bizUniversities).map((u, i) => (
                <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <Card to={`/universities/${u.slug}`} className="h-full">
                    <div className="h-36 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                    <div className="p-4">
                      <Badge color="accent">{u.countryName}</Badge>
                      <h3 className="font-display font-bold text-gray-900 dark:text-white mt-2 text-sm">{u.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{u.tuitionFees}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {section === "masters" && (
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6">
              {["MSc Computer Science", "MBA", "MSc Data Science", "MSc Engineering", "MA International Relations", "MSc AI & Machine Learning"].map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">{m}</h3>
                  <p className="text-sm text-gray-500 mt-2">1–2 year program. Available across Cyprus, Netherlands, Greece and more.</p>
                  <Link to="/courses" className="text-primary-600 text-sm font-semibold mt-3 inline-flex items-center gap-1">Explore <FiArrowRight /></Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {section === "scholarships" && (
          <div className="grid sm:grid-cols-2 gap-6">
            {scholarships.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
                <Badge color={s.type === "Government" ? "primary" : "accent"}>{s.type}</Badge>
                <h3 className="font-display font-bold text-gray-900 dark:text-white mt-3">{s.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{s.desc}</p>
                <p className="text-primary-600 font-semibold mt-3 text-sm">Amount: {s.amount}</p>
                <p className="text-xs text-gray-400 mt-1">Eligibility: {s.eligibility}</p>
              </motion.div>
            ))}
          </div>
        )}

        {section === "visa" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold">98% Visa Success Rate</h3>
              <p className="mt-2 text-primary-100">Our meticulous documentation and interview preparation ensures your visa is approved.</p>
            </div>
            {["Document verification and organisation", "Financial proof preparation", "Visa application filing", "Mock visa interviews", "Embassy appointment scheduling", "Post-visa travel guidance"].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold shrink-0">{i + 1}</div>
                <span className="text-gray-700 dark:text-gray-300">{step}</span>
              </motion.div>
            ))}
          </div>
        )}

        {section === "accommodation" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🏫", title: "On-Campus Housing", desc: "University dormitories with meal plans, Wi-Fi and security.", cost: "€300–€800/month" },
              { icon: "🏠", title: "Homestay", desc: "Live with a local family for cultural immersion and support.", cost: "$400–$700/month" },
              { icon: "🏢", title: "Private Apartment", desc: "Independent living with shared or single options near campus.", cost: "€500–€1,200/month" },
              { icon: "👥", title: "Shared Student Housing", desc: "Co-living spaces with international students.", cost: "$300–$600/month" },
              { icon: "🛡️", title: "Verified & Safe", desc: "All accommodations verified by UAIP for safety and quality.", cost: "UAIP Verified" },
              { icon: "🚗", title: "Near Campus", desc: "Housing selected for proximity to your university.", cost: "Walking distance" },
            ].map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <div className="text-4xl mb-3">{h.icon}</div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white">{h.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{h.desc}</p>
                <p className="text-primary-600 font-semibold mt-3 text-sm">{h.cost}</p>
              </motion.div>
            ))}
          </div>
        )}

        {section === "education-loans" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Education Loan Assistance</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">We help you secure education loans from leading banks at preferential rates. Our team assists with documentation, collateral and the complete application process.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {["Loans up to ₹40,00,000", "Preferential interest rates", "Collateral-free options up to ₹7.5L", "Flexible repayment tenure", "Quick approval process", "Tax benefits under Sec 80E"].map((f, i) => (
                <div key={i} className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                  <FiCheck className="text-green-500 shrink-0" /><span className="text-gray-700 dark:text-gray-300 text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Section>

      <CTASection />
    </>
  );
}
