import { motion } from "framer-motion";
import { Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";


const ReviewPanel = ({ review }) => {

  const [copiedCode, setCopiedCode] = useState(null);


  const handleCopy = async (code) => {

  await navigator.clipboard.writeText(code);

  setCopiedCode(code);

  setTimeout(() => {
    setCopiedCode(null);
  }, 2000);

};

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-10 max-w-6xl px-6"
    >

      <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">


        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-4">

          <Sparkles 
            size={22}
            className="text-blue-500"
          />

          <h2 className="text-lg font-semibold text-white">
            AI Code Review
          </h2>

        </div>



        {/* Markdown */}
        <div className="prose prose-invert max-w-none px-6 py-6">


          <ReactMarkdown

            remarkPlugins={[remarkGfm]}

            rehypePlugins={[rehypeHighlight]}


            components={{

              code({inline, className, children}) {

                const codeText = String(children).replace(/\n$/, "");


                if(inline){

                  return (
                    <code className="rounded bg-slate-800 px-1.5 py-1 text-blue-300">
                      {children}
                    </code>
                  );
                }


                return (
                  <div className="group relative my-5 overflow-hidden rounded-xl border border-slate-700 bg-slate-950">


                    {/* Code header */}
                    <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">

                      <span className="text-xs text-slate-400">
                        Code
                      </span>


                      <button

                        onClick={() => handleCopy(codeText)}

                        className="flex items-center gap-2 text-xs text-slate-400 transition hover:text-white"

                      >

                        {
                          copiedCode === codeText 
                          ?
                          <Check size={14}/>
                          :
                          <Copy size={14}/>
                        }


                        {
                          copiedCode === codeText 
                          ? 
                          "Copied"
                          :
                          "Copy"
                        }

                      </button>


                    </div>


                    <pre className="overflow-x-auto p-5 text-sm">

                      <code className={className}>

                        {children}

                      </code>

                    </pre>


                  </div>
                );
              }

            }}

          >

            {review}

          </ReactMarkdown>


        </div>


      </div>


    </motion.section>
  );
};


export default ReviewPanel;