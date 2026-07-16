import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiLock, FiMail, FiEye, FiEyeOff, FiTrendingUp } from "react-icons/fi";
import { PageHero, Section } from "../components/UI";
import Logo from "../components/Logo";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  return (
    <>
      <PageHero
        title="Student Portal"
        subtitle="Login to track your applications, compare universities and manage your journey."
        image="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Login" }]}
        badge="Student Access"
      />

      <Section>
        <div className="max-w-md mx-auto">
          {loggedIn ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4"><FiUser size={32} /></div>
              <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Welcome, {form.name || form.email || "Student"}!</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">You're now logged in to your student portal.</p>
              <div className="mt-6 space-y-3 text-left">
                <div className="p-4 rounded-xl bg-primary-50 dark:bg-gray-700 flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Application Status</span>
                  <span className="font-semibold text-primary-600">In Review</span>
                </div>
                <div className="p-4 rounded-xl bg-accent-50 dark:bg-gray-700 flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Documents Uploaded</span>
                  <span className="font-semibold text-accent-600">4 / 6</span>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Saved Universities</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">3</span>
                </div>
              </div>
              <Link to="/" className="btn-primary mt-6 inline-flex">Go to Home</Link>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="text-center mb-6">
                <Logo size={48} textClass="text-gray-900 dark:text-white inline-block" />
              </div>

              <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-full mb-6">
                <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${mode === "login" ? "bg-white dark:bg-gray-800 text-primary-600 shadow" : "text-gray-500"}`}>Login</button>
                <button onClick={() => setMode("register")} className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${mode === "register" ? "bg-white dark:bg-gray-800 text-primary-600 shadow" : "text-gray-500"}`}>Register</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "register" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                    <div className="relative"><FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                  <div className="relative"><FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                  <div className="relative"><FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input required type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{showPassword ? <FiEyeOff /> : <FiEye />}</button></div>
                </div>
                {mode === "login" && <div className="flex justify-between text-sm"><label className="flex items-center gap-2 text-gray-600 dark:text-gray-400"><input type="checkbox" /> Remember me</label><a href="#" className="text-primary-600 hover:underline">Forgot password?</a></div>}
                <button type="submit" className="btn-primary w-full justify-center">{mode === "login" ? "Login" : "Create Account"}</button>
              </form>

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-700 dark:to-gray-700 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400"><FiTrendingUp className="inline mr-1 text-primary-600" /> Track applications, compare universities & more</p>
              </div>
            </motion.div>
          )}
        </div>
      </Section>
    </>
  );
}
