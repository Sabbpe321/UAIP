import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheckCircle, FiCalendar, FiUser, FiMail, FiPhone, FiClock } from "react-icons/fi";
import { PageHero, Section, CTASection } from "../components/UI";
import { company } from "../data/content";

export default function BookCounselling() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", mode: "online", interest: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/counselling`, {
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
        title="Book Free Counselling"
        subtitle="Schedule a one-on-one session with our expert education counsellors. Completely free."
        image="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Book Counselling" }]}
        badge="100% Free"
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Benefits */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">Why Book a Session?</h2>
            <div className="mt-6 space-y-4">
              {[
                "Personalised guidance based on your profile and goals",
                "Honest advice — no false promises or upselling",
                "Explore courses, countries and universities best for you",
                "Understand fees, scholarships and visa requirements",
                "Get a clear roadmap for your education journey",
                "Involve your parents in the decision-making process",
              ].map((b, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                  <FiCheckCircle className="text-green-500 mt-1 shrink-0" /><span className="text-gray-700 dark:text-gray-300">{b}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-800">
              <h3 className="font-display font-bold text-gray-900 dark:text-white">Session Details</h3>
              <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p><FiClock className="inline mr-2" /> Duration: 45–60 minutes</p>
                <p><FiPhone className="inline mr-2" /> Mode: Online or In-person</p>
                <p><FiCalendar className="inline mr-2" /> Available: Mon–Sat, 9AM–7PM</p>
                <p><FiCheckCircle className="inline mr-2 text-green-500" /> Completely Free</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
                  <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Booking Confirmed!</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">We'll send a confirmation email with session details shortly.</p>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Schedule Your Session</h2>
                  <p className="text-gray-500 text-sm mt-1">Fill in your details and pick a convenient time.</p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">I'm interested in</label>
                      <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">Select an option</option>
                        <option>Study in India</option>
                        <option>Study Abroad</option>
                        <option>MBBS Admission</option>
                        <option>Engineering</option>
                        <option>MBA / Business</option>
                        <option>Scholarships</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Date *</label>
                        <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Time *</label>
                        <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="">Select time</option>
                          <option>9:00 AM – 11:00 AM</option>
                          <option>11:00 AM – 1:00 PM</option>
                          <option>2:00 PM – 4:00 PM</option>
                          <option>4:00 PM – 7:00 PM</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Session Mode</label>
                      <div className="flex gap-3">
                        {["online", "in-person"].map((m) => (
                          <button key={m} type="button" onClick={() => setForm({ ...form, mode: m })} className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${form.mode === m ? "bg-primary-600 text-white border-primary-600" : "border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400"}`}>
                            {m === "online" ? "💻 Online" : "🏢 In-Person"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button type="submit" disabled={sending} className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"><FiCalendar /> {sending ? "Submitting..." : "Confirm Booking"}</button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
