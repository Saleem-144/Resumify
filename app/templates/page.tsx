import Link from "next/link";

export const metadata = {
  title: "Resume Templates Built for ATS and Recruiters | ATSvolution",
  description: "Explore our collection of ATS-friendly resume templates designed with AI to help you land your dream job. Choose from entry-level to executive styles.",
};

export default function TemplatesPage() {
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
              <Link className="text-sm font-semibold text-[#06B6D4]" href="/templates">Templates</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/score">Check Score</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/ats-guide">ATS Guide</Link>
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

      <main className="max-w-4xl mx-auto py-20 px-4 sm:px-6 lg:px-8 prose prose-slate prose-lg lg:prose-xl">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
          Resume Templates Built for ATS and Recruiters
        </h1>
        
        <p className="lead text-xl text-slate-600 mb-12">
          In today's competitive job market, your resume is more than just a document—it's your first impression. But before it even reaches a recruiter's hands, it must first navigate the complex world of <span className="font-semibold text-[#06B6D4]">Applicant Tracking Systems (ATS)</span>. Using an <span className="font-semibold">AI resume builder</span> to select the right <span className="font-semibold">resume templates</span> is no longer an option; it's a necessity for <span className="font-semibold text-slate-900">job search success</span>. At ATSvolution, we've engineered every template to bridge the gap between AI parsing and human recruitment, ensuring you present a <span className="font-semibold">job winning resume</span> every single time.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Why ATS-Friendly Templates Increase Your Chances</h2>
        <p>
          Most modern employers use <span className="font-semibold">smart resume software</span> to filter out unqualified candidates before they even get to the interview stage. If your resume isn't optimized for these digital gatekeepers, it might never be seen by a human recruiter. This is where <span className="font-semibold">resume optimization</span> comes into play. An <span className="font-semibold">ATS friendly resume</span> uses a <span className="font-semibold">professional resume format</span> that is easy for machines to read while remaining visually appealing to humans.
        </p>
        <p>
          Our <span className="font-semibold">AI resume generator</span> ensures that your contact information, experience, and education are categorized correctly, preventing common parsing errors that plague traditional <span className="font-semibold">resume templates</span>. By choosing a <span className="font-semibold">resume design for ATS</span>, you're effectively speaking the machine's language, which directly translates to more interview invitations.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Smart AI Resume Templates for Every Career Level</h2>
        <p>
          We understand that career growth tools must be adaptable. Whether you're just starting your journey or looking to secure a seat in the C-suite, ATSvolution offers a <span className="font-semibold">quick resume creator</span> that scales with your experience.
        </p>

        <h3 className="text-2xl font-semibold text-slate-800 mt-10 mb-4">Entry Level</h3>
        <p>
          For fresh graduates and those pivoting to a new industry, our entry-level templates focus on skills and academic achievements. These designs emphasize your potential and <span className="font-semibold">career growth tools</span>, helping you stand out even without years of industry experience. The <span className="font-semibold">automated resume builder</span> identifies transferable skills that match the job description perfectly.
        </p>

        <h3 className="text-2xl font-semibold text-slate-800 mt-10 mb-4">Mid Career</h3>
        <p>
          When you have 5-10 years of experience, your resume needs to demonstrate a clear upward trajectory. Our mid-career <span className="font-semibold">resume templates</span> are designed to highlight specific accomplishments and metrics. With <span className="font-semibold">resume scoring</span>, you can see exactly how well your professional summary and experience bullet points align with the specific role you're targeting.
        </p>

        <h3 className="text-2xl font-semibold text-slate-800 mt-10 mb-4">Executive</h3>
        <p>
          Executive-level resumes require an authoritative tone and sophisticated design. These <span className="font-semibold">job winning resume</span> templates focus on leadership impact, strategic vision, and high-level results. We use conservative spacing and premium typography to reflect the weight of your experience, all while maintaining perfect ATS readability.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Designed for Speed and Job Ease</h2>
        <p>
          Job searching is often a full-time job in itself. Our platform is built for speed, allowing you to go from a blank page to a finished, <span className="font-semibold">ATS friendly resume</span> in under 60 seconds.
        </p>
        <ul className="list-disc pl-6 space-y-4 text-slate-600">
          <li><strong>Clean, Parser-Friendly Layouts:</strong> No tables or complex graphics that break the ATS librarian.</li>
          <li><strong>Keyword Optimization:</strong> Our AI suggests the exact terminology used by recruiters in your field.</li>
          <li><strong>Recruiter Readability:</strong> High-contrast typography that makes scanning for info effortless for human eyes.</li>
          <li><strong>Real-time AI Suggestions:</strong> Get feedback on your phrasing as you type to maximize impact.</li>
        </ul>

        <p className="mt-16 text-slate-600 italic">
          Wondering how to get the most out of these templates? Check out our guide on <Link href="/how-to-use" className="text-[#06B6D4] font-bold hover:underline">How to Use</Link> our platform for maximum results.
        </p>

        <div className="mt-24 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-12 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to stand out?</h2>
          <p className="text-slate-300 mb-10 max-w-xl mx-auto">
            Choose from our collection of expert-approved templates and start building your resume with AI today.
          </p>
          <Link href="/builder">
            <button className="bg-[#a2f4fd] text-slate-900 px-12 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-[#a2f4fd]/20">
              Start Building with AI Templates
            </button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-12 border-t border-slate-200">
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
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/templates">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Company</h6>
              <ul className="space-y-4">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/how-to-use">How to Use</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/mission">Our Mission</Link></li>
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
              <Link aria-label="Facebook" className="text-slate-400 hover:text-[#06B6D4] transition-all" href="#">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Link>
              <Link aria-label="Instagram" className="text-slate-400 hover:text-[#06B6D4] transition-all" href="#">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* SEO Data (Internal Use) */}
      <div className="hidden">
        <h3>SEO Elements</h3>
        <p>SEO Title: Resume Templates Built for ATS and Recruiters | ATSvolution</p>
        <p>Meta Description: Explore our collection of ATS-friendly resume templates designed with AI to help you land your dream job. Choose from entry-level to executive styles.</p>
        <p>URL Slug: templates</p>
        <p>5 Long-tail keywords: best resume templates for tech jobs, modern ATS friendly resume designs, professional resume format for mid-career professionals, executive resume templates with high ATS score, AI suggested resume keywords for job success</p>
        <p>Image Alt Text 1: AI-powered ATS friendly resume template showcase</p>
        <p>Image Alt Text 2: Professional resume design for recruiter readability and ATS scoring</p>
      </div>
    </div>
  );
}
