import { useState } from "react";
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import CodeEditor from "../components/CodeEditior"
import ReviewPanel from '../components/ReviewPannel'

import { reviewCodeAPI } from "../services/api";


const Home = () => {

  const [code, setCode] = useState(
`function add(a, b) {
  return a + b;
}`
  );

  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")



const handleReview = async () => {

  if (!code.trim()) {
    setError("Please enter some code before reviewing.");
    return;
  }


  try {

    setLoading(true);
    setReview("");
    setError("");


    const data = await reviewCodeAPI(code);


    setReview(data.review);


  } catch (error) {

    console.log(error);

    setError(
      "Something went wrong while reviewing your code. Please try again."
    );


  } finally {

    setLoading(false);

  }

};


  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <Hero />


      <CodeEditor
        code={code}
        setCode={setCode}
        onReview={handleReview}
        loading={loading}
      />

 {/* Error Message */}
    {
      error && (
        <div className="mx-auto mt-8 max-w-6xl px-6">

          <div
            className="
              rounded-2xl
              border
              border-red-500/20
              bg-red-500/10
              p-5
              text-red-400
            "
          >

            <p className="font-medium">
              ⚠️ {error}
            </p>

          </div>

        </div>
      )
    }

    {/* loading */}

      {
        loading && (
          <div className="mx-auto mt-10 max-w-6xl px-6">

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">

              <p className="animate-pulse text-blue-400">
                ✨ Gemini is reviewing your code...
              </p>

            </div>

          </div>
        )
      }



      {
        review && !loading && (
          <ReviewPanel review={review} />
        )
      }


    </main>
  );
};


export default Home;