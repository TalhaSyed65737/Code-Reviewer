import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center lg:py-24">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400"
      >
        Powered by Gemini AI
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl"
      >
        Review Your Code Like a
        <span className="text-blue-500"> Senior Software Engineer</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 max-w-3xl text-lg leading-8 text-slate-400"
      >
        Paste your code and receive detailed AI-powered feedback including
        bugs, performance improvements, best practices, security suggestions,
        and a professionally refactored version.
      </motion.p>
    </section>
  );
};

export default Hero;