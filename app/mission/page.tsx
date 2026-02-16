import Link from "next/link";

export const metadata = {
  title: "Our Mission – Smarter Resumes for Career Growth | ATSvolution",
  description: "Discover our mission to empower job seekers through AI resume software. We build ATS-friendly resume tools to help you achieve job search success.",
};

export default function MissionPage() {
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
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/ats-guide">ATS Guide</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors" href="/how-to-use">How to Use</Link>
              <Link className="text-sm font-semibold text-[#06B6D4]" href="/mission">Our Mission</Link>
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
          Our Mission – Smarter Resumes for Career Growth
        </h1>
        
        <p className="lead text-xl text-slate-600 mb-12">
          At ATSvolution, we believe that every talented individual deserves a fair shot at their dream job. Unfortunately, the modern hiring process is often opaque and intimidating. Between complex <span className="font-semibold text-slate-900">Applicant Tracking Systems</span> and the rapid pace of recruitment, many qualified candidates get lost in the shuffle. Our mission is to level the playing field by providing an <span className="font-semibold text-[#06B6D4]">AI resume builder</span> that empowers job seekers with the same technology used by top-tier recruiters. We are dedicated to your <span className="font-semibold text-slate-900">career growth tools</span> and long-term <span className="font-semibold text-[#06B6D4]">job search success</span>.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Making Job Applications Easier with AI</h2>
        <p>
          Applying for jobs shouldn't be a source of constant stress. We've built our <span className="font-semibold text-slate-900">smart resume software</span> to handle the technical complexities of <span className="font-semibold text-[#06B6D4]">resume optimization</span> so you can focus on what truly matters: your skills and your story. By integrating advanced AI directly into our <span className="font-semibold">quick resume creator</span>, we've transformed a task that used to take hours into a seamless, few-minute experience.
        </p>
        <p>
          Our <span className="font-semibold text-slate-900 text-lg italic">vision of accessibility and speed</span> means that high-quality <span className="font-semibold">job application tools</span> are no longer reserved for those who can afford expensive career coaches. We provide professional-grade <span className="font-semibold">resume templates</span> and real-time guidance to everyone, ensuring that a lack of formatting knowledge never stands in the way of a great career.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Helping Users Beat ATS Filters</h2>
        <p>
          The reality of modern recruitment is that machines are the first readers of your resume. Our <span className="font-semibold">AI resume generator</span> is specifically engineered to create <span className="font-semibold text-slate-900">ATS friendly resumes</span> that pass through these digital filters with ease. We stay at the forefront of <span className="font-semibold text-[#06B6D4]">resume design for ATS</span>, constantly updating our algorithms to reflect the latest changes in how software parses and ranks candidates.
        </p>
        <p>
          But beating the filter is only half the battle. Once your resume reaches a human, it needs to be compelling. Our <span className="font-semibold text-slate-900">automated resume builder</span> balances these two needs perfectly, creating a <span className="font-semibold text-[#06B6D4]">job winning resume</span> that machines can read and humans want to hire.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Resume Tools Built for Real Hiring Needs</h2>
        <p>
          ATSvolution isn't just about code; it's about understanding the psychology of hiring. We've collaborated with HR professionals and recruiters to build <span className="font-semibold text-slate-900">job application tools</span> that address real pain points in the hiring process. From <span className="font-semibold text-[#06B6D4]">resume scoring</span> to targeted keyword suggestions, every feature is designed to increase your visibility in a crowded marketplace.
        </p>
        <p>
          We believe in <span className="font-semibold text-slate-900 italic">simplicity and professional outcomes</span>. Our platform removes the guesswork from <span className="font-semibold">professional resume format</span> selection, providing you with a clear, data-driven path to your next interview.
        </p>

        <h2 className="text-3xl font-semibold text-slate-900 mt-16 mb-6">Our Vision for Job Search Success</h2>
        <p>
          Our ultimate goal is to see you succeed. We measure our impact not just by the number of resumes created, but by the number of lives changed through <span className="font-semibold text-[#06B6D4]">career growth tools</span>. As we look to the future, we continue to innovate in the space of <span className="font-semibold text-slate-900">smart resume software</span>, always keeping the job seeker's needs at the center of our development.
        </p>
        <p>
          We are committed to providing a platform that is:
        </p>
        <ul className="list-disc pl-6 space-y-4 text-slate-600">
          <li><strong>Accessible:</strong> Easy for anyone to use, regardless of technical skill.</li>
          <li><strong>Fast:</strong> Respecting your time by delivering results in minutes.</li>
          <li><strong>Intelligent:</strong> Powered by the latest AI to give you a competitive edge.</li>
          <li><strong>Effective:</strong> Focused on the single goal of getting you hired.</li>
        </ul>

        <p className="mt-16 text-slate-600 italic">
          Want to see our mission in action? Explore our <Link href="/templates" className="text-[#06B6D4] font-bold hover:underline">Resume Templates</Link> or follow our guide on <Link href="/how-to-use" className="text-[#06B6D4] font-bold hover:underline">How to Use</Link> our AI tools for your next application.
        </p>

        <div className="mt-24 bg-gradient-to-br from-slate-900 to-[#0e7490] rounded-[3rem] p-12 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Be part of the future of hiring.</h2>
          <p className="text-slate-200 mb-10 max-w-xl mx-auto">
            Join thousands of users who have already achieved job search success with our smarter resume tools.
          </p>
          <Link href="/builder">
            <button className="bg-[#a2f4fd] text-slate-900 px-12 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-[#a2f4fd]/20">
              Join Thousands of Successful Job Seekers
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
        <p>SEO Title: Our Mission – Smarter Resumes for Career Growth | ATSvolution</p>
        <p>Meta Description: Discover our mission to empower job seekers through AI resume software. We build ATS-friendly resume tools to help you achieve job search success.</p>
        <p>URL Slug: mission</p>
        <p>5 Long-tail keywords: why we build AI resume tools, empowering job seekers with smarter resumes, mission for transparent and easy hiring process, smarter career growth tools vision, vision for automated resume builder technology</p>
        <p>Image Alt Text 1: ATSvolution mission statement to empower career growth</p>
        <p>Image Alt Text 2: Modern professional achieving job search success using AI tools</p>
      </div>
    </div>
  );
}
