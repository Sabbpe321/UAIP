import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch, FiClock, FiGlobe } from "react-icons/fi";
import { Section, PageHero, CTASection, Badge } from "../components/UI";
import { courses, universities } from "../data/content";

const categories = ["All", "Medical", "Technical", "Business", "Hospitality", "Specialised", "Humanities", "Creative", "Science", "Wellness"];

function getCountryCountForCourse(course) {
  const courseCountries = new Set();
  universities.forEach((u) => {
    const hasProgram = u.programs.some((p) => {
      const prog = p.toLowerCase();
      const courseName = course.name.toLowerCase();
      const courseSlug = course.slug;
      return (
        prog.includes(courseName) ||
        courseName.includes(prog.split(" ")[0]) ||
        (courseSlug === "mbbs" && prog.includes("mbbs")) ||
        (courseSlug === "engineering" && (prog.includes("b.tech") || prog.includes("m.tech") || prog.includes("engineering"))) ||
        (courseSlug === "mba" && prog.includes("mba")) ||
        (courseSlug === "business" && prog.includes("bba")) ||
        (courseSlug === "computer-science" && (prog.includes("computer science") || prog.includes("b.sc. computer"))) ||
        (courseSlug === "computer-applications" && (prog.includes("bca") || prog.includes("mca"))) ||
        (courseSlug === "nursing" && prog.includes("nursing")) ||
        (courseSlug === "pharmacy" && prog.includes("pharm")) ||
        (courseSlug === "law" && (prog.includes("llb") || prog.includes("llm"))) ||
        (courseSlug === "hotel-management" && prog.includes("hotel management")) ||
        (courseSlug === "hotel-management-bhm" && (prog.includes("bhmct") || prog.includes("bhm"))) ||
        (courseSlug === "agriculture" && prog.includes("agriculture")) ||
        (courseSlug === "education" && (prog.includes("b.ed") || prog.includes("m.ed"))) ||
        (courseSlug === "journalism" && (prog.includes("bjmc") || prog.includes("journalism"))) ||
        (courseSlug === "social-work" && (prog.includes("bsw") || prog.includes("msw"))) ||
        (courseSlug === "library-science" && prog.includes("lib")) ||
        (courseSlug === "ayurveda" && prog.includes("bams")) ||
        (courseSlug === "physiotherapy" && (prog.includes("bpt") || prog.includes("mpt"))) ||
        (courseSlug === "design" && (prog.includes("design") || prog.includes("b.des"))) ||
        (courseSlug === "animation-vfx" && prog.includes("animation")) ||
        (courseSlug === "filmmaking" && prog.includes("filmmaking")) ||
        (courseSlug === "yoga" && prog.includes("yoga")) ||
        (courseSlug === "paramedical" && (prog.includes("paramedical") || prog.includes("allied health") || prog.includes("optometry") || prog.includes("radiology"))) ||
        (courseSlug === "ai" && prog.includes("ai")) ||
        (courseSlug === "data-science" && prog.includes("data science"))
      );
    });
    if (hasProgram) courseCountries.add(u.countryName);
  });
  return courseCountries.size;
}

export default function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const courseCountryCounts = useMemo(() => {
    const counts = {};
    courses.forEach((c) => { counts[c.slug] = getCountryCountForCourse(c); });
    return counts;
  }, []);

  const filtered = courses.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === "All" || c.category === category;
    return matchesSearch && matchesCat;
  });

  return (
    <>
      <PageHero
        title="Explore Courses"
        subtitle="From MBBS to AI — find the perfect program for your global career."
        image="https://images.pexels.com/photos/2280570/pexels-photo-2280570.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Courses" }]}
        badge="12+ Programs"
      />

      <Section>
        <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses..." className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${category === cat ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"}`}>{cat}</button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={`/courses/${c.slug}`} className="group block bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{c.icon}</div>
                  <Badge color={c.category === "Medical" ? "primary" : "accent"}>{c.category}</Badge>
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">{c.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">{c.overview}</p>
                <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><FiClock /> {c.duration}</span>
                  <span className="flex items-center gap-1"><FiGlobe /> {courseCountryCounts[c.slug] || 0} countries</span>
                </div>
                <div className="mt-4 text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Explore Course <FiArrowRight /></div>
              </Link>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-gray-500 py-10">No courses found. Try a different search.</p>}
      </Section>

      <CTASection />
    </>
  );
}
