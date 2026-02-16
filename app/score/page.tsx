"use client";

import { useState, ChangeEvent } from "react";
import Link from "next/link";

export default function ScorePage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        setError("Currently, only PDF files are supported for instant scoring.");
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError("");
      setAnalysis(null);
    }
  };

  const handleCheckScore = async () => {
    if (!file) {
      setError("Please upload a resume to check its score.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 1. Parse PDF
      const formData = new FormData();
      formData.append("file", file);

      const parseRes = await fetch("/api/parseResume", {
        method: "POST",
        body: formData,
      });

      if (!parseRes.ok) throw new Error("Failed to read the file.");
      const { resumeText } = await parseRes.json();

      // 2. Check Score
      const scoreRes = await fetch("/api/checkScore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });

      if (!scoreRes.ok) throw new Error("Failed to analyze resume.");
      const data = await scoreRes.json();
      
      setAnalysis(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-[#a2f4fd] text-slate-900 p-2 rounded-xl flex items-center justify-center shadow-lg shadow-[#a2f4fd]/20">
                <span className="material-symbols-outlined text-2xl font-bold">auto_awesome</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">ATSvolution</span>
            </Link>
            <div className="hidden md:flex items-center gap-10">
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/">Home</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/templates">Templates</Link>
              <Link className="text-sm font-semibold text-[#06B6D4]" href="/score">Check Score</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/ats-guide">ATS Guide</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/how-to-use">How to Use</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/mission">Our Mission</Link>
            </div>
            <div>
              <Link href="/builder">
                <button className="bg-[#a2f4fd] text-slate-900 px-6 py-2.5 rounded-xl font-bold hover:shadow-[#a2f4fd]/50 hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg text-sm focus:ring-2 focus:ring-[#a2f4fd] outline-none">
                  Build My Resume
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="w-full px-6 md:px-12 lg:px-20 py-20">
        {!analysis ? (
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight">
              How Does Your Resume <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#a2f4fd]">Score Against ATS?</span>
            </h1>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium">
              Don't leave your career to chance. Upload your current resume and see if it passes the digital gatekeepers.
            </p>

            <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-50 mb-12">
              <div className={`relative group cursor-pointer rounded-[2rem] border-4 border-dashed transition-all p-16 text-center ${
                file ? "bg-emerald-50/30 border-emerald-200" : "bg-slate-50/30 border-slate-100 hover:border-[#a2f4fd] hover:bg-white"
              }`}>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="space-y-6">
                  <div className={`size-24 rounded-[2rem] mx-auto flex items-center justify-center transition-all duration-500 ${
                    file ? "bg-emerald-500 text-white" : "bg-white text-slate-300 shadow-lg group-hover:text-[#06B6D4]"
                  }`}>
                    <span className="material-symbols-outlined text-5xl">{file ? "check_circle" : "upload_file"}</span>
                  </div>
                  <div>
                    <p className="text-xl font-black text-slate-900">{file ? file.name : "Drop your Resume PDF here"}</p>
                    <p className="text-sm font-bold text-slate-400 mt-2 italic">PDF format recommended for accurate scanning</p>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl font-bold flex items-center justify-center gap-3 border border-red-100">
                  <span className="material-symbols-outlined">error</span>
                  {error}
                </div>
              )}

              <button
                onClick={handleCheckScore}
                disabled={loading || !file}
                className={`mt-10 w-full py-8 rounded-[2rem] text-2xl font-black transition-all ${
                  loading ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-slate-900 text-white hover:bg-slate-800 shadow-2xl hover:scale-[1.01]"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-4">
                    <svg className="animate-spin h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing Your Chances...
                  </span>
                ) : "Check My ATS Score Now"}
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              {/* Score Circle Card */}
              <div className="lg:col-span-1 bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-50 text-center">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-widest mb-10">Overall Score</h2>
                <div className="relative size-56 mx-auto mb-10">
                  <svg className="size-full" viewBox="0 0 100 100">
                    <circle className="text-slate-100 stroke-current" strokeWidth="10" fill="transparent" r="40" cx="50" cy="50" />
                    <circle 
                      className={`${analysis.score > 80 ? 'text-emerald-500' : analysis.score > 60 ? 'text-amber-500' : 'text-red-500'} stroke-current transition-all duration-1000 ease-out`}
                      strokeWidth="10" 
                      strokeDasharray={`${analysis.score * 2.51} 251`}
                      strokeLinecap="round" 
                      fill="transparent" 
                      r="40" cx="50" cy="50" 
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-black text-slate-900">{analysis.score}%</span>
                  </div>
                </div>
                <p className="text-lg text-slate-600 font-medium leading-relaxed italic">
                  "{analysis.summary}"
                </p>
              </div>

              {/* Analysis Details */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-50">
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center gap-3">
                    <span className={`material-symbols-outlined ${analysis.score >= 90 ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {analysis.score >= 90 ? 'verified' : 'warning'}
                    </span> 
                    {analysis.score >= 90 ? 'Elite Refinements' : 'Areas for Improvement'}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {analysis.feedback.weaknesses.map((w: string, i: number) => (
                      <div key={i} className={`flex gap-4 p-6 rounded-2xl border ${
                        analysis.score >= 90 ? 'bg-emerald-50/50 border-emerald-100' : 'bg-red-50/50 border-red-100'
                      }`}>
                        <span className={`material-symbols-outlined ${analysis.score >= 90 ? 'text-emerald-500' : 'text-red-500'}`}>
                          {analysis.score >= 90 ? 'check' : 'close'}
                        </span>
                        <p className="text-slate-700 font-bold leading-snug">{w}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-50">
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#06B6D4]">auto_awesome</span> 
                    {analysis.score >= 95 ? 'You are Hired Ready!' : 'Next Steps to Success'}
                  </h3>
                  <p className="text-xl text-slate-600 mb-10 font-medium leading-relaxed">
                    {analysis.score >= 95 
                      ? "Your resume is in the top 1% of all candidates. You have perfectly aligned your skills with ATS expectations. Now, go apply with total confidence!"
                      : analysis.score >= 85
                      ? "You're almost there! Your resume is strong, but using our AI builder can help you squeeze out that final 10% to ensure you're the #1 candidate."
                      : "Based on your analysis, your current resume has a high risk of being rejected by modern ATS filters. Our AI builder can fix these issues in seconds."}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <Link href="/builder" className="flex-1">
                      <button className="w-full py-8 rounded-[2rem] bg-gradient-to-r from-[#06B6D4] to-[#a2f4fd] text-slate-900 text-2xl font-black shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4">
                        {analysis.score >= 90 ? 'Try Another Style' : 'Build My 95%+ Resume'}
                        <span className="material-symbols-outlined text-3xl">bolt</span>
                      </button>
                    </Link>
                    {analysis.score >= 90 && (
                      <button 
                        onClick={() => setAnalysis(null)}
                        className="flex-1 py-8 rounded-[2rem] bg-slate-100 text-slate-900 text-2xl font-black hover:bg-slate-200 transition-all flex items-center justify-center gap-4"
                      >
                        Check Another
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-32 pb-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <span className="text-2xl font-bold tracking-tight text-slate-900">ATSvolution</span>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xs">
                Helping you beat the bots and get hired faster with empathy and ease.
              </p>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Product</h6>
              <ul className="space-y-5">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/">Home</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/builder">ATS Tool</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/score">Check Score</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Company</h6>
              <ul className="space-y-5">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/mission">About Us</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/how-to-use">Contact</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/mission">Careers</Link></li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-2">
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Privacy & Terms</h6>
              <ul className="space-y-5">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Privacy Policy</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-16 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-10">
            <p className="text-slate-500 font-medium text-sm">© 2024 ATSvolution AI. Made with confidence for you.</p>
            <div className="flex gap-10">
              <Link aria-label="Facebook" className="text-slate-400 hover:text-[#06B6D4] transition-all hover:scale-110" href="#">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Link>
              <Link aria-label="Instagram" className="text-slate-400 hover:text-[#06B6D4] transition-all hover:scale-110" href="#">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
