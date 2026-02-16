import Link from "next/link";

export const metadata = {
  title: "What an ATS-Friendly Resume Looks Like | ATSvolution Guide",
  description: "Learn the anatomy of a perfect ATS-friendly resume. Discover best practices for layout, keywords, and formatting to beat the bots and get hired.",
};

export default function AtsGuidePage() {
  return (
    <div className="bg-[#F8FAFC]">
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
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/">Home</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/templates">Templates</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/score">Check Score</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/how-to-use">How to Use</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/mission">Our Mission</Link>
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

      <main className="max-w-4xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            📝 What an <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#a2f4fd]">ATS-Friendly Resume</span> Looks Like
          </h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            An ATS-friendly resume is designed to be readable both by human recruiters and by Applicant Tracking Systems (ATS). 
            Optimizing for both content and layout is the secret to getting your application noticed.
          </p>
        </div>

        <div className="space-y-16">
          {/* Section 1 */}
          <section className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-slate-50">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
              <span className="size-12 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center font-black">1</span>
              Clean and Standard Layout
            </h2>
            <div className="prose prose-slate prose-lg max-w-none">
              <ul className="space-y-4">
                <li><strong>No tables, text boxes, or images:</strong> ATS often cannot read content inside complex graphics or tables.</li>
                <li><strong>Single-column format:</strong> Keeps the parsing sequence simple and error-free.</li>
                <li><strong>Standard fonts:</strong> Use Arial, Calibri, or Roboto. Avoid decorative or "artistic" fonts.</li>
                <li><strong>Consistent spacing:</strong> Use uniform spacing between sections for visual and technical clarity.</li>
              </ul>
              
              <div className="mt-10 p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 font-mono text-sm text-slate-700">
                <p className="font-bold text-[#06B6D4] mb-4 uppercase tracking-widest text-xs">// ATS-FRIENDLY EXAMPLE</p>
                <p>NAME<br/>Email | Phone | LinkedIn</p>
                <p className="mt-4 font-bold">SUMMARY</p>
                <p>A concise paragraph highlighting your experience, skills, and achievements.</p>
                <p className="mt-4 font-bold">EXPERIENCE</p>
                <p>Job Title | Company | Location | Dates<br/>- Achievement 1 (quantified)<br/>- Achievement 2 (quantified)</p>
                <p className="mt-4 font-bold">EDUCATION</p>
                <p>Degree | Institution | Year</p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-slate-50">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
              <span className="size-12 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center font-black">2</span>
              Keyword Optimization
            </h2>
            <div className="prose prose-slate prose-lg max-w-none">
              <p>ATS software scans for job-specific keywords directly from the job description.</p>
              <ul className="space-y-4 mt-6">
                <li>Include <strong>exact keywords</strong> naturally in your skills, experience, and summary.</li>
                <li>Use <strong>industry terms</strong> rather than generic phrases.</li>
                <li>Avoid <strong>keyword stuffing</strong>—human readability is just as important once you pass the bot.</li>
              </ul>
              <div className="mt-8 p-6 bg-[#a2f4fd]/5 rounded-2xl border border-[#a2f4fd]/20">
                <p className="text-sm italic text-slate-600 mb-2"><strong>Job description:</strong> "Python, SQL, Machine Learning, Data Analysis"</p>
                <p className="text-[#0e7490] font-bold underline">ATS-friendly phrasing:</p>
                <p className="text-slate-800">"Developed machine learning models using <strong>Python</strong> and <strong>SQL</strong> to improve <strong>data analysis</strong> efficiency."</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-slate-50">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
              <span className="size-12 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center font-black">3</span>
              Quantified Achievements
            </h2>
            <div className="prose prose-slate prose-lg max-w-none">
              <p>Both ATS and human recruiters favor metrics that demonstrate your real impact:</p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                  <p className="text-emerald-700 font-bold mb-2">✅ DO THIS</p>
                  <p className="text-slate-700 text-sm">"Increased sales by <strong>25% in six months</strong> using targeted marketing campaigns."</p>
                </div>
                <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
                  <p className="text-red-700 font-bold mb-2">❌ AVOID THIS</p>
                  <p className="text-slate-700 text-sm">"Responsible for marketing campaigns."</p>
                </div>
              </div>
            </div>
          </section>

          {/* Summary Checklist Table */}
          <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 shadow-2xl text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 size-64 bg-[#a2f4fd]/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
              <span className="material-symbols-outlined text-[#a2f4fd] text-4xl">task_alt</span>
              Summary Checklist
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="py-4 font-black uppercase tracking-widest text-xs text-[#a2f4fd]">Element</th>
                    <th className="py-4 font-black uppercase tracking-widest text-xs text-[#a2f4fd]">Best Practice</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800">
                    <td className="py-4 font-bold">Layout</td>
                    <td className="py-4">Single-column, clean spacing, no graphics</td>
                  </tr>
                  <tr className="border-b border-slate-800">
                    <td className="py-4 font-bold">Headings</td>
                    <td className="py-4">Standard: Summary, Experience, Education, Skills</td>
                  </tr>
                  <tr className="border-b border-slate-800">
                    <td className="py-4 font-bold">Keywords</td>
                    <td className="py-4">Align with job description naturally</td>
                  </tr>
                  <tr className="border-b border-slate-800">
                    <td className="py-4 font-bold">Achievements</td>
                    <td className="py-4">Quantified with metrics (%, $, numbers)</td>
                  </tr>
                  <tr className="border-b border-slate-800">
                    <td className="py-4 font-bold">File Format</td>
                    <td className="py-4">DOCX or text-based PDF</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/builder">
                <button className="bg-[#a2f4fd] text-slate-900 px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl shadow-[#a2f4fd]/20">
                  Build My ATS-Ready Resume Now
                </button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 mb-20">
            <div className="col-span-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900 block mb-6">ATSvolution</span>
              <p className="text-slate-600 leading-relaxed max-w-xs">
                Helping you beat the bots and get hired faster with AI-powered precision.
              </p>
            </div>
            <div>
              <h6 className="font-bold text-xs uppercase tracking-widest mb-6 text-slate-900">Resources</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] text-sm" href="/templates">Templates</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] text-sm" href="/score">Check Score</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] text-sm" href="/ats-guide">ATS Guide</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold text-xs uppercase tracking-widest mb-6 text-slate-900">Company</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] text-sm" href="/mission">Our Mission</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] text-sm" href="/how-to-use">How to Use</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-200 text-center">
            <p className="text-slate-500 text-sm font-medium">© 2024 ATSvolution AI. Designed for your success.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
