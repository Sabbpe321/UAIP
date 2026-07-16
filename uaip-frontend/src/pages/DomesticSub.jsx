import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge, EmptyState } from "../components/UI";
import { domesticNav, universities, courses, scholarships, admissionSteps, faqs } from "../data/content";
import { useState } from "react";

const sectionContent = {
  "partner-universities": {
    title: "Domestic Partner Universities",
    subtitle: "Explore our trusted Indian university partners.",
    image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg",
  },
  "admission-process": {
    title: "Domestic Admission Process",
    subtitle: "A clear, step-by-step guide to Indian university admissions.",
    image: "https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg",
  },
  eligibility: {
    title: "Eligibility for Domestic Education",
    subtitle: "Understand the requirements for studying in India.",
    image: "https://images.pexels.com/photos/1438117/pexels-photo-1438117.jpeg",
  },
  courses: {
    title: "Domestic Courses",
    subtitle: "Explore programs offered by our Indian partner universities.",
    image: "https://images.pexels.com/photos/207685/pexels-photo-207685.jpeg",
  },
  fees: {
    title: "Domestic Education Fees",
    subtitle: "Transparent breakdown of tuition and living costs in India.",
    image: "https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg",
  },
  scholarships: {
    title: "Domestic Scholarships",
    subtitle: "Financial aid and scholarships for studying in India.",
    image: "https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg",
  },
  hostel: {
    title: "Hostel & Accommodation",
    subtitle: "Safe, comfortable living arrangements at Indian universities.",
    image: "https://images.pexels.com/photos/2466756/pexels-photo-2466756.jpeg",
  },
  career: {
    title: "Career Opportunities in India",
    subtitle: "Build a successful career with an Indian degree.",
    image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
  },
  faqs: {
    title: "Domestic Education FAQs",
    subtitle: "Answers to common questions about studying in India.",
    image: "https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg",
  },
};

export default function DomesticSub() {
  const { section } = useParams();
  const content = sectionContent[section];
  if (!content) return <Navigate to="/domestic" replace />;
  const domesticUniversities = universities.filter((u) => u.country === "india");
  const domesticFaqs = faqs.slice(0, 4);

  return (
    <>
      <PageHero title={content.title} subtitle={content.subtitle} image={content.image} breadcrumb={[{ label: "Home", path: "/" }, { label: "Domestic", path: "/domestic" }, { label: content.title }]} />

      <div className="bg-primary-600 text-white py-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 min-w-max">
          {domesticNav.map((n) => (
            <Link key={n.path} to={n.path} className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${n.path === `/domestic/${section}` ? "bg-white text-primary-600" : "hover:bg-white/20"}`}>{n.label}</Link>
          ))}
        </div>
      </div>

      <Section>
        {section === "partner-universities" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {domesticUniversities.map((u, i) => (
              <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card to={`/universities/${u.slug}`} className="h-full">
                  <div className="h-44 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white">{u.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{u.overview}</p>
                    <div className="mt-3 text-sm font-semibold text-primary-600 flex items-center gap-1">View Details <FiArrowRight /></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {section === "admission-process" && (
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-accent-400"></div>
              {admissionSteps.map((step, i) => (
                <motion.div key={step.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative flex gap-6 mb-8">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold shrink-0 z-10">{step.step}</div>
                  <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2"><span className="text-2xl">{step.icon}</span><h4 className="font-display font-bold text-gray-900 dark:text-white">{step.title}</h4></div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {section === "eligibility" && (
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { title: "Undergraduate (UG)", reqs: ["10+2 or equivalent from a recognised board", "Minimum 45–50% marks (varies by course)", "Entrance exams for some courses (JEE, NEET, CLAT etc.)", "English proficiency for international students"] },
              { title: "Postgraduate (PG)", reqs: ["Bachelor's degree in relevant discipline", "Minimum 50% in graduation", "Entrance exams (CAT, GATE, MAT etc.) for select programs", "Work experience for MBA programs"] },
              { title: "International Students", reqs: ["Valid passport", "Student Visa (S Visa)", "Equivalence certificate from AIU", "English proficiency proof (IELTS/TOEFL)"] },
            ].map((cat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.reqs.map((r, j) => <li key={j} className="flex items-start gap-3"><FiCheck className="text-green-500 mt-1 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{r}</span></li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        )}

        {section === "courses" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {courses.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <Link to={`/courses/${c.slug}`} className="block bg-white dark:bg-gray-800 rounded-2xl p-5 text-center card-hover border border-gray-100 dark:border-gray-700 h-full">
                  <div className="text-4xl mb-2">{c.icon}</div>
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{c.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{c.duration}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {section === "fees" && (
          <div className="max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-700">
              <table className="w-full text-left">
                <thead className="bg-primary-600 text-white">
                  <tr><th className="p-4">Program Type</th><th className="p-4">Annual Tuition</th><th className="p-4">Monthly Living</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {[
                    { type: "Bachelor's (B.A/B.Sc/B.Com)", t: "₹30,000 – ₹1,20,000", l: "₹8,000 – ₹15,000" },
                    { type: "B.Tech / Engineering", t: "₹80,000 – ₹2,50,000", l: "₹10,000 – ₹18,000" },
                    { type: "MBBS", t: "₹50,000 – ₹15,00,000", l: "₹10,000 – ₹20,000" },
                    { type: "MBA / PG", t: "₹1,00,000 – ₹5,00,000", l: "₹12,000 – ₹20,000" },
                    { type: "Diploma", t: "₹20,000 – ₹80,000", l: "₹8,000 – ₹15,000" },
                  ].map((row, i) => (
                    <tr key={i} className="bg-white dark:bg-gray-800 hover:bg-primary-50 dark:hover:bg-gray-700">
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{row.type}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{row.t}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{row.l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === "scholarships" && (
          <div className="grid sm:grid-cols-2 gap-6">
            {scholarships.filter((s) => s.type === "Government" || s.type === "University" || s.type === "Need-Based").slice(0, 6).map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
                <Badge color={s.type === "Government" ? "primary" : "accent"}>{s.type}</Badge>
                <h3 className="font-display font-bold text-gray-900 dark:text-white mt-3">{s.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{s.desc}</p>
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-gray-500">Amount: <strong className="text-primary-600">{s.amount}</strong></span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {section === "hostel" && (
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: "🏠", title: "On-Campus Hostel", desc: "University-managed hostels with mess, Wi-Fi and 24/7 security. Single and shared rooms available.", cost: "₹5,000–₹12,000/month" },
                { icon: "🏢", title: "Off-Campus PG", desc: "Paying guest accommodations near campus with flexible meal options and furnished rooms.", cost: "₹6,000–₹15,000/month" },
                { icon: "🏘️", title: "Shared Apartment", desc: "Independent apartments shared with fellow students for more freedom and privacy.", cost: "₹8,000–₹20,000/month" },
                { icon: "🛡️", title: "Safety & Support", desc: "All accommodations verified by UAIP for safety, hygiene and proximity to campus.", cost: "Verified & Secure" },
              ].map((h, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                  <div className="text-4xl mb-3">{h.icon}</div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white">{h.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{h.desc}</p>
                  <p className="text-primary-600 font-semibold mt-3 text-sm">{h.cost}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {section === "career" && (
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { sector: "IT & Software", desc: "India's IT sector employs millions with roles in development, testing, DevOps and AI.", companies: "TCS, Infosys, Wipro, HCL, Tech Mahindra" },
              { sector: "Healthcare", desc: "Growing demand for doctors, nurses and healthcare administrators across hospitals.", companies: "Apollo, Fortis, AIIMS, Max Healthcare" },
              { sector: "Manufacturing & Core", desc: "Engineering graduates find opportunities in automotive, energy and infrastructure.", companies: "Tata, Mahindra, L&T, BHEL, Maruti" },
              { sector: "Banking & Finance", desc: "Strong demand for finance, accounting and analytics professionals.", companies: "HDFC, ICICI, SBI, Axis, Goldman Sachs" },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
                <h3 className="font-display font-bold text-lg text-primary-600">{c.sector}</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{c.desc}</p>
                <p className="text-sm text-gray-500 mt-2">Top recruiters: <strong className="text-gray-700 dark:text-gray-300">{c.companies}</strong></p>
              </motion.div>
            ))}
          </div>
        )}

        {section === "faqs" && (
          <div className="max-w-3xl mx-auto space-y-4">
            {domesticFaqs.map((f, i) => <FAQItem key={i} faq={f} delay={i * 0.1} />)}
          </div>
        )}
      </Section>

      <CTASection />
    </>
  );
}

function FAQItem({ faq, delay = 0 }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay }} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-5 text-left flex justify-between items-center">
        <span className="font-semibold text-gray-900 dark:text-white">{faq.q}</span>
        <span className={`text-primary-600 text-xl transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} className="overflow-hidden">
        <p className="p-5 pt-0 text-gray-600 dark:text-gray-400 text-sm">{faq.a}</p>
      </motion.div>
    </motion.div>
  );
}
