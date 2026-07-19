import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";
import { Code2, Sparkles } from "lucide-react";

const CodeEditor = ({ code, setCode, onReview, loading }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-6 max-w-6xl px-6"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">

          <div className="flex items-center gap-3">
            <Code2 size={20} className="text-blue-500" />

            <h2 className="font-semibold text-white">
              Code Editor
            </h2>
          </div>


          <select
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 outline-none"
          >
            <option>
              JavaScript
            </option>
          </select>

        </div>


        {/* Editor */}
        <Editor
          height="clamp(250px, 35vh, 350px)" 
          //250:small screens, 35vh:around 35% vh (Normal laptop), 350:large screens
          language="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value)}
          options={{
            minimap: {
              enabled: false,
            },
            fontSize: 15,
            padding: {
              top: 20,
            },
            scrollBeyondLastLine: false,
          }}
        />


        {/* Review Button */}
        <div className="flex justify-end border-t border-slate-800 p-4">

  <button
  onClick={onReview}
  disabled={loading}
  className="
    group
    flex
    items-center
    gap-2
    rounded-xl
    bg-gradient-to-r
    from-blue-600
    to-indigo-600
    px-6
    py-3
    font-semibold
    text-white
    shadow-lg
    shadow-blue-500/20
    transition-all
    duration-300
    hover:scale-[1.02]
    hover:shadow-blue-500/40
    active:scale-95
    disabled:cursor-not-allowed
    disabled:opacity-60
  "
>

  <Sparkles
    size={18}
    className={loading ? "animate-spin" : "transition-transform duration-300 group-hover:rotate-12"}
  />


  {
    loading
    ?
    "Reviewing..."
    :
    "Review Code"
  }


</button>

</div>

      </div>
    </motion.section>
  );
};

export default CodeEditor;