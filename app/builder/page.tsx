"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ResumeBuilder() {
  const searchParams = useSearchParams();
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [generatedResume, setGeneratedResume] = useState("");
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [template, setTemplate] = useState("modern");
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t = searchParams.get("template");
    if (t) setTemplate(t);
  }, [searchParams]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        setError("Please upload a PDF file.");
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file || !jobDescription.trim()) {
      setError("Please provide both a PDF resume and a job description.");
      return;
    }

    setLoading(true);
    setError("");
    setGeneratedResume("");
    setGeneratedCoverLetter("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const parseResponse = await fetch("/api/parseResume", {
        method: "POST",
        body: formData,
      });

      if (!parseResponse.ok) {
        throw new Error("Failed to parse resume. Please try again.");
      }

      const { resumeText: extractedText } = await parseResponse.json();
      setResumeText(extractedText);

      const generateResponse = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: extractedText,
          jobDescription,
          template,
          linkedinUrl,
        }),
      });

      if (!generateResponse.ok) {
        throw new Error("Failed to generate content. Please try again.");
      }

      const data = await generateResponse.json();
      setGeneratedResume(data.resumeText || "");
      setGeneratedCoverLetter(data.coverLetter || "");
      setStep(2); // Move to results step
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!generatedResume) return;

    setLoading(true);
    try {
      const response = await fetch("/api/exportResume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: generatedResume, format: "docx", template }),
      });

      if (!response.ok) {
        throw new Error(`Failed to export resume as DOCX.`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Optimized_Resume.docx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err: any) {
      setError(err.message || `Failed to download the DOCX file.`);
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
              <div className="bg-[#a2f4fd] text-slate-900 p-2 rounded-xl flex items-center justify-center shadow-lg shadow-[#a2f4fd]/20 group-hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-2xl font-bold">auto_awesome</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">ATSvolution</span>
            </Link>
            <div className="hidden md:flex items-center gap-10">
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/">Home</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/templates">Templates</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/score">Check Score</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/ats-guide">ATS Guide</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/how-to-use">How to Use</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/mission">Our Mission</Link>
            </div>
            <div>
              <Link href="/builder">
                <button className="bg-[#a2f4fd] text-slate-900 px-6 py-2.5 rounded-xl font-bold hover:shadow-[#a2f4fd]/50 hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg text-sm focus:ring-2 focus:ring-[#a2f4fd] outline-none border-none">
                  Build My Resume
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Step Progress */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
            <div className={`absolute top-1/2 left-0 h-0.5 bg-[#a2f4fd] -z-10 -translate-y-1/2 transition-all duration-500 ${step === 2 ? 'w-full' : 'w-0'}`}></div>
            
            {[
              { s: 1, label: 'Optimization', icon: 'settings_suggest' },
              { s: 2, label: 'Success', icon: 'verified' }
            ].map((item) => (
              <div key={item.s} className="flex flex-col items-center gap-3 bg-[#F8FAFC] px-4">
                <div className={`size-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  step >= item.s ? "bg-[#a2f4fd] text-slate-900 shadow-lg shadow-[#a2f4fd]/20" : "bg-white text-slate-400 border border-slate-200"
                }`}>
                  <span className="material-symbols-outlined font-bold">{item.icon}</span>
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest ${step >= item.s ? "text-slate-900" : "text-slate-400"}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {step === 1 ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight sm:text-5xl mb-4">
                Let's Beat the <span className="text-[#06B6D4]">Bots</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Upload your resume and the job description. Our AI will handle the rest, ensuring your experience shines through the ATS.
              </p>
            </div>

            <div className="bg-white shadow-2xl shadow-slate-200/50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Template Selection */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-8 rounded-lg bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm font-bold">palette</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider">1. Select Visual Style</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { id: 'modern', name: 'Modern', icon: 'dashboard', desc: 'Tech & Modern' },
                      { id: 'executive', name: 'Executive', icon: 'menu_book', desc: 'Formal & Elite' },
                      { id: 'minimal', name: 'Minimal', icon: 'remove', desc: 'Clean & Simple' },
                      { id: 'compact', name: 'Compact', icon: 'grid_view', desc: 'Metric Heavy' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTemplate(t.id)}
                        className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all group ${
                          template === t.id 
                          ? "border-[#a2f4fd] bg-[#a2f4fd]/10 text-[#0e7490] shadow-inner" 
                          : "border-slate-50 hover:border-slate-200 text-slate-400 bg-slate-50/50"
                        }`}
                      >
                        <span className={`material-symbols-outlined text-3xl transition-transform group-hover:scale-110 ${template === t.id ? "font-bold" : ""}`}>{t.icon}</span>
                        <div className="text-center">
                          <span className="block text-xs font-black uppercase tracking-widest">{t.name}</span>
                          <span className="block text-[10px] opacity-60 font-medium">{t.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  {/* File Upload */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm font-bold">upload_file</span>
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider">2. Upload Resume</h2>
                    </div>
                    <div className={`relative group cursor-pointer rounded-[2rem] border-2 border-dashed transition-all p-10 text-center ${
                      file ? "bg-emerald-50/50 border-emerald-200" : "bg-slate-50/50 border-slate-200 hover:border-[#a2f4fd] hover:bg-white"
                    }`}>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="space-y-4">
                        <div className={`size-16 rounded-2xl mx-auto flex items-center justify-center transition-colors ${
                          file ? "bg-emerald-500 text-white" : "bg-white text-slate-400 shadow-sm group-hover:text-[#06B6D4]"
                        }`}>
                          <span className="material-symbols-outlined text-3xl">{file ? "check_circle" : "cloud_upload"}</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{file ? file.name : "Choose PDF or Drag here"}</p>
                          <p className="text-xs text-slate-400 mt-1">PDF format (max 10MB)</p>
                        </div>
                        {file && (
                          <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-xs font-bold text-red-500 hover:underline">Remove file</button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Job Description */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm font-bold">description</span>
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider">3. Target Role & Profile</h2>
                    </div>
                    <div className="space-y-4">
                      <textarea
                        rows={6}
                        className="block w-full rounded-[2rem] border-slate-100 bg-slate-50/50 border p-6 shadow-inner focus:bg-white focus:border-[#a2f4fd] focus:ring-[#a2f4fd] transition-all sm:text-sm resize-none"
                        placeholder="Paste the job description here..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                      />
                      <div className="relative">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                          <span className="material-symbols-outlined text-slate-400 text-lg">link</span>
                        </div>
                        <input
                          type="url"
                          className="block w-full rounded-full border-slate-100 bg-slate-50/50 border py-4 pl-14 pr-6 shadow-inner focus:bg-white focus:border-[#a2f4fd] focus:ring-[#a2f4fd] transition-all sm:text-sm"
                          placeholder="LinkedIn URL (Optional)"
                          value={linkedinUrl}
                          onChange={(e) => setLinkedinUrl(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 rounded-2xl text-sm text-red-600 border border-red-100 flex items-center gap-3">
                    <span className="material-symbols-outlined">error</span>
                    <span className="font-bold">{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full group relative overflow-hidden py-6 px-4 rounded-[2rem] shadow-xl shadow-[#a2f4fd]/30 text-xl font-black text-slate-900 bg-[#a2f4fd] transition-all hover:scale-[1.01] active:scale-[0.98] ${
                    loading ? "opacity-50 cursor-not-allowed" : "hover:shadow-2xl hover:shadow-[#a2f4fd]/50"
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {loading ? (
                      <>
                        <svg className="animate-spin h-6 w-6 text-slate-900" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Optimizing Your Career...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate My Success Plan</span>
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">bolt</span>
                      </>
                    )}
                  </div>
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center">
              <div className="size-20 rounded-[2rem] bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-100/50">
                <span className="material-symbols-outlined text-4xl font-bold">check_circle</span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Success! Your Career is Optimized.</h1>
              <p className="text-slate-500 mb-8">Download your resume and use the cover letter to land that interview.</p>
              <button 
                onClick={() => setStep(1)} 
                className="text-sm font-bold text-[#06B6D4] hover:underline flex items-center gap-2 mx-auto"
              >
                <span className="material-symbols-outlined text-sm">restart_alt</span>
                Start over with new details
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Optimized Resume Card */}
              <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col h-[800px]">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 uppercase tracking-widest">Optimized Resume</h2>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="bg-[#a2f4fd] text-slate-900 px-6 py-3 rounded-2xl font-bold text-sm hover:shadow-lg hover:shadow-[#a2f4fd]/30 transition-all flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">download</span>
                    DOCX
                  </button>
                </div>
                <div className="flex-1 relative overflow-hidden rounded-2xl border border-slate-50 bg-slate-50/30">
                  <textarea
                    readOnly
                    className="w-full h-full p-8 bg-transparent font-mono text-sm text-slate-700 resize-none focus:outline-none leading-relaxed"
                    value={generatedResume}
                  />
                </div>
              </div>

              {/* Cover Letter Card */}
              <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 flex flex-col h-[800px]">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 uppercase tracking-widest">Cover Letter</h2>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedCoverLetter);
                      alert("Cover letter copied to clipboard!");
                    }}
                    className="bg-indigo-50 text-indigo-600 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-indigo-100 transition-all flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    Copy
                  </button>
                </div>
                <div className="flex-1 relative overflow-hidden rounded-2xl border border-slate-50 bg-slate-50/30">
                  <textarea
                    readOnly
                    className="w-full h-full p-8 bg-transparent font-mono text-sm text-slate-700 resize-none focus:outline-none leading-relaxed"
                    value={generatedCoverLetter}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-12 border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-2xl font-bold tracking-tight text-slate-900">ATSvolution</span>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xs">
                Helping you beat the bots and get hired faster with empathy and ease.
              </p>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Product</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/">Home</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/#templates">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Company</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">About Us</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Contact</Link></li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-2">
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Privacy & Terms</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Privacy Policy</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-10">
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
