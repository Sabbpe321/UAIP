import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheckCircle, FiUser, FiMail, FiPhone, FiFileText } from "react-icons/fi";
import { PageHero, Section } from "../components/UI";
import { universities, courses, countries } from "../data/content";

export default function Apply() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", university: "", course: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero
        title="Apply Now"
        subtitle="Start your application to study at top universities in India and abroad."
        image="https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Apply Now" }]}
        badge="Begin Your Application"
      />

      <Section>
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Application Submitted!</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Thank you, {form.name}. Our team will review your application and contact you within 24 hours.</p>
            </motion.div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              {/* Steps indicator */}
              <div className="flex items-center justify-center mb-8">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? "bg-primary-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-400"}`}>{s}</div>
                    {s < 2 && <div className={`w-16 h-1 ${step > s ? "bg-primary-600" : "bg-gray-200 dark:bg-gray-700"}`}></div>}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">Personal Information</h2>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                      <div className="relative"><FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                        <div className="relative"><FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone *</label>
                        <div className="relative"><FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
                      </div>
                    </div>
                    <button type="button" onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.phone} className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">Next: Select Program →</button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-4">Program Selection</h2>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Country</label>
                      <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">Select country</option>
                        {countries.map((c) => <option key={c.slug} value={c.name}>{c.flag} {c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred University</label>
                      <select value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">Select university</option>
                        {universities.map((u) => <option key={u.slug} value={u.name}>{u.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Course</label>
                      <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">Select course</option>
                        {courses.map((c) => <option key={c.slug} value={c.name}>{c.icon} {c.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Additional Information</label>
                      <div className="relative"><FiFileText className="absolute left-3 top-3 text-gray-400" /><textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" placeholder="Tell us about your academic background..." /></div>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center">← Back</button>
                      <button type="submit" disabled={sending} className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed">{sending ? "Submitting..." : "Submit Application"}</button>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
