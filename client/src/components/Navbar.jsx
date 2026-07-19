import { motion } from "framer-motion";
import { FiCode } from "react-icons/fi";

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
            <FiCode className="text-xl text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              AI Code Reviewer
            </h1>

            <p className="text-xs text-slate-400">
              Review code with Gemini AI
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>

          <span className="text-sm font-medium text-emerald-400">
            AI Ready
          </span>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;