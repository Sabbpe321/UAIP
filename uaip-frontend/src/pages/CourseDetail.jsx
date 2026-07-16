import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiBriefcase, FiGlobe, FiClock } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge } from "../components/UI";
import { courses, universities, countries } from "../data/content";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((c) => c.slug === slug);
  if (!course) return <Navigate to="/courses" replace />;

  const relatedUniversities = universities.filter((u) =>
    u.programs.some((p) => {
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
    })
  ).slice(0, 6);
  const displayUniversities = relatedUniversities.length > 0 ? relatedUniversities : universities.filter((u) => course.popularCountries.some((c) => u.countryName.includes(c) || c.includes(u.countryName))).slice(0, 4);

  return (
    <>
      <PageHero
        title={course.name}
        subtitle={course.overview}
        image="https://images.pexels.com/photos/2280570/pexels-photo-2280570.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Courses", path: "/courses" }, { label: course.name }]}
        badge={`${course.icon} ${course.category}`}
      />

      {/* Quick facts */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3"><FiClock className="text-accent-400 text-2xl" /><div><div className="text-xs text-primary-100">Duration</div><div className="font-semibold">{course.duration}</div></div></div>
          <div className="flex items-center gap-3"><FiGlobe className="text-accent-400 text-2xl" /><div><div className="text-xs text-primary-100">Category</div><div className="font-semibold">{course.category}</div></div></div>
          <div className="flex items-center gap-3"><FiBriefcase className="text-accent-400 text-2xl" /><div><div className="text-xs text-primary-100">Career Paths</div><div className="font-semibold">{course.career.length}+ roles</div></div></div>
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Course Overview</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.overview}</p>

            <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mt-8 mb-4">Popular Countries for {course.name}</h3>
            <div className="flex flex-wrap gap-3">
              {course.popularCountries.map((c, i) => (
                <Link key={i} to="/countries" className="px-4 py-2 rounded-full bg-primary-50 dark:bg-gray-800 text-primary-600 font-medium text-sm border border-primary-200 dark:border-gray-700 hover:bg-primary-600 hover:text-white transition-all">{c}</Link>
              ))}
            </div>

            <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mt-8 mb-4">Career Opportunities</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.career.map((role, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                  <FiCheck className="text-green-500 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{role}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-display font-bold text-lg">Apply for {course.name}</h3>
              <p className="text-sm text-primary-100 mt-2">Get expert guidance on admissions for {course.name}.</p>
              <Link to="/apply" className="btn-accent w-full justify-center mt-4">Apply Now <FiArrowRight /></Link>
              <Link to="/book-counselling" className="block text-center mt-3 text-sm text-white hover:text-accent-300 underline">Book Free Counselling</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Related Universities */}
      <Section className="bg-gray-50 dark:bg-gray-800/30">
        <SectionTitle eyebrow="Where to Study" title={`Universities offering ${course.name}`} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayUniversities.map((u, i) => (
            <motion.div key={u.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card to={`/universities/${u.slug}`} className="h-full">
                <div className="h-32 overflow-hidden"><img src={u.banner} alt={u.name} className="w-full h-full object-cover" /></div>
                <div className="p-4">
                  <Badge color="accent">{u.countryName}</Badge>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mt-2 text-sm">{u.name}</h3>
                  <div className="mt-2 text-xs font-semibold text-primary-600 flex items-center gap-1">View <FiArrowRight /></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection title={`Ready to Pursue ${course.name}?`} subtitle="Book a free counselling session to find the right university for you." />
    </>
  );
}
