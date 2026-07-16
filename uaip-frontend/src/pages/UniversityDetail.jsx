import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowRight, FiCheck, FiCalendar, FiDollarSign, FiClock, FiAward, FiUsers, FiMapPin, FiGlobe } from "react-icons/fi";
import { Section, SectionTitle, PageHero, Card, CTASection, Badge } from "../components/UI";
import { universities, countries, courses } from "../data/content";

export default function UniversityDetail() {
  const { slug } = useParams();
  const uni = universities.find((u) => u.slug === slug);
  const [activeTab, setActiveTab] = useState("overview");
  if (!uni) return <Navigate to="/universities" replace />;
  const country = countries.find((c) => c.slug === uni.country);

  const relatedCourses = courses.filter((course) =>
    uni.programs.some((prog) =>
      prog.toLowerCase().includes(course.name.toLowerCase()) ||
      course.name.toLowerCase().includes(prog.toLowerCase()) ||
      (course.slug === "mbbs" && prog.toLowerCase().includes("mbbs")) ||
      (course.slug === "engineering" && (prog.toLowerCase().includes("b.tech") || prog.toLowerCase().includes("m.tech") || prog.toLowerCase().includes("engineering"))) ||
      (course.slug === "mba" && prog.toLowerCase().includes("mba")) ||
      (course.slug === "business" && prog.toLowerCase().includes("bba")) ||
      (course.slug === "computer-science" && (prog.toLowerCase().includes("computer science") || prog.toLowerCase().includes("b.sc. computer"))) ||
      (course.slug === "computer-applications" && (prog.toLowerCase().includes("bca") || prog.toLowerCase().includes("mca"))) ||
      (course.slug === "nursing" && prog.toLowerCase().includes("nursing")) ||
      (course.slug === "pharmacy" && (prog.toLowerCase().includes("pharm"))) ||
      (course.slug === "law" && (prog.toLowerCase().includes("llb") || prog.toLowerCase().includes("llm"))) ||
      (course.slug === "hotel-management" && prog.toLowerCase().includes("hotel management")) ||
      (course.slug === "hotel-management-bhm" && (prog.toLowerCase().includes("bhmct") || prog.toLowerCase().includes("bhm"))) ||
      (course.slug === "agriculture" && prog.toLowerCase().includes("agriculture")) ||
      (course.slug === "education" && (prog.toLowerCase().includes("b.ed") || prog.toLowerCase().includes("m.ed"))) ||
      (course.slug === "journalism" && (prog.toLowerCase().includes("bjmc") || prog.toLowerCase().includes("journalism"))) ||
      (course.slug === "social-work" && (prog.toLowerCase().includes("bsw") || prog.toLowerCase().includes("msw"))) ||
      (course.slug === "library-science" && prog.toLowerCase().includes("lib")) ||
      (course.slug === "ayurveda" && prog.toLowerCase().includes("bams")) ||
      (course.slug === "physiotherapy" && (prog.toLowerCase().includes("bpt") || prog.toLowerCase().includes("mpt"))) ||
      (course.slug === "design" && (prog.toLowerCase().includes("design") || prog.toLowerCase().includes("b.des"))) ||
      (course.slug === "animation-vfx" && prog.toLowerCase().includes("animation")) ||
      (course.slug === "filmmaking" && prog.toLowerCase().includes("filmmaking")) ||
      (course.slug === "yoga" && prog.toLowerCase().includes("yoga")) ||
      (course.slug === "paramedical" && (prog.toLowerCase().includes("paramedical") || prog.toLowerCase().includes("allied health") || prog.toLowerCase().includes("optometry") || prog.toLowerCase().includes("radiology"))) ||
      (course.slug === "ai" && prog.toLowerCase().includes("ai")) ||
      (course.slug === "data-science" && prog.toLowerCase().includes("data science"))
    )
  );

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "programs", label: "Programs" },
    { id: "courses", label: "Courses" },
    { id: "admission", label: "Admission" },
    { id: "gallery", label: "Gallery" },
  ];

  return (
    <>
      <PageHero
        title={uni.name}
        subtitle={uni.overview.slice(0, 120) + "..."}
        image={uni.banner}
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Universities", path: "/universities" }, { label: uni.shortName }]}
        badge={`${country?.flag || ""} ${uni.countryName}`}
      />

      {/* Quick facts bar */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { icon: FiDollarSign, label: "Tuition", value: uni.tuitionFees },
            { icon: FiClock, label: "Duration", value: uni.duration },
            { icon: FiCalendar, label: "Intake", value: uni.intake },
            { icon: FiAward, label: "Established", value: uni.established },
            ...(uni.website ? [{ icon: FiGlobe, label: "Website", value: uni.website, href: uni.website }] : []),
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <f.icon className="text-accent-400 text-2xl shrink-0" />
              <div><div className="text-xs text-primary-100">{f.label}</div>
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-sm hover:text-accent-300 underline">{f.value}</a>
                ) : (
                  <div className="font-semibold text-sm">{f.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${activeTab === t.id ? "border-primary-600 text-primary-600" : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">About {uni.name}</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{uni.overview}</p>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800"><div className="text-xs text-gray-400">Type</div><div className="font-semibold text-gray-900 dark:text-white">{uni.type}</div></div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800"><div className="text-xs text-gray-400">Country</div><div className="font-semibold text-gray-900 dark:text-white">{uni.countryName}</div></div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800"><div className="text-xs text-gray-400">Established</div><div className="font-semibold text-gray-900 dark:text-white">{uni.established}</div></div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800"><div className="text-xs text-gray-400">Intake</div><div className="font-semibold text-gray-900 dark:text-white">{uni.intake}</div></div>
                  </div>
                </div>
              )}

              {activeTab === "programs" && (
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Programs Offered</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {uni.programs.map((p, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 card-hover">
                        <FiCheck className="text-green-500 shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 font-medium">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "courses" && (
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Related Courses</h2>
                  {relatedCourses.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {relatedCourses.map((course, i) => (
                        <Link key={i} to={`/courses/${course.slug}`} className="p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 card-hover group hover:border-primary-300 dark:hover:border-primary-600 transition-all">
                          <div className="flex items-start gap-3">
                            <span className="text-3xl">{course.icon}</span>
                            <div>
                              <h3 className="font-display font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">{course.name}</h3>
                              <p className="text-sm text-primary-600 font-medium mt-1">{course.category}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{course.overview}</p>
                              <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                                <FiClock className="w-3 h-3" />
                                <span>{course.duration}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <p>No specific courses found for this university.</p>
                      <Link to="/courses" className="text-primary-600 font-semibold mt-2 inline-block hover:underline">Browse All Courses</Link>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "admission" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">Eligibility</h3>
                    <p className="text-gray-600 dark:text-gray-400 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">{uni.eligibility}</p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">Tuition Fees</h3>
                    <p className="text-primary-600 font-bold text-xl p-4 rounded-xl bg-primary-50 dark:bg-gray-800">{uni.tuitionFees}</p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">Duration</h3>
                    <p className="text-gray-600 dark:text-gray-400 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">{uni.duration}</p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">Admission Intake</h3>
                    <p className="text-gray-600 dark:text-gray-400 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">{uni.intake}</p>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">Placement</h3>
                    <p className="text-gray-600 dark:text-gray-400 p-4 rounded-xl bg-gray-50 dark:bg-gray-800">{uni.placement}</p>
                  </div>
                </div>
              )}

              {activeTab === "gallery" && (
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">Campus Gallery</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(uni.gallery.length > 0 ? uni.gallery : [uni.banner]).map((img, i) => (
                      <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-xl overflow-hidden h-48 group">
                        <img src={img} alt={`${uni.shortName} campus ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-display font-bold text-lg">Apply to {uni.shortName}</h3>
              <p className="text-sm text-primary-100 mt-2">Get expert assistance with your application to {uni.name}.</p>
              <Link to="/apply" className="btn-accent w-full justify-center mt-4">Apply Now <FiArrowRight /></Link>
              <Link to="/book-counselling" className="block text-center mt-3 text-sm text-white hover:text-accent-300 underline">Book Free Counselling</Link>
              {uni.website && (
                <a href={uni.website} target="_blank" rel="noopener noreferrer" className="block text-center mt-3 text-sm text-white hover:text-accent-300 underline">
                  Visit Official Website
                </a>
              )}
            </div>

            {country && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-3">About {country.name}</h3>
                <div className="flex items-center gap-2 mb-3"><span className="text-2xl">{country.flag}</span><span className="text-gray-700 dark:text-gray-300">{country.name}</span></div>
                <p className="text-sm text-gray-500 line-clamp-3">{country.overview}</p>
                <Link to={`/countries/${country.slug}`} className="text-primary-600 text-sm font-semibold mt-3 inline-flex items-center gap-1">Explore {country.name} <FiArrowRight /></Link>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <h3 className="font-display font-bold text-gray-900 dark:text-white mb-3">Related Courses</h3>
              <div className="space-y-2">
                {courses.slice(0, 4).map((c) => (
                  <Link key={c.slug} to={`/courses/${c.slug}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">
                    <span className="text-lg">{c.icon}</span> {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <CTASection title={`Interested in ${uni.shortName}?`} subtitle="Our counsellors will guide you through the entire admission process." />
    </>
  );
}
