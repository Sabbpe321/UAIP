import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="mb-6 flex justify-center"><Logo size={60} showText={false} /></div>
        <h1 className="text-8xl font-display font-extrabold gradient-text">404</h1>
        <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mt-4">Page Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-md mx-auto">The page you're looking for doesn't exist or has been moved. Let's get you back on track.</p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link to="/" className="btn-primary"><FiHome /> Back to Home</Link>
          <Link to="/contact" className="btn-outline"><FiArrowLeft /> Contact Us</Link>
        </div>
      </motion.div>
    </div>
  );
}
