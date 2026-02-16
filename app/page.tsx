import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#F8FAFC] selection:bg-[#a2f4fd]/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="bg-[#a2f4fd] text-slate-900 p-2 rounded-xl flex items-center justify-center shadow-lg shadow-[#a2f4fd]/20">
                <span className="material-symbols-outlined text-2xl font-bold">auto_awesome</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">ATSvolution</span>
            </div>
            <div className="hidden md:flex items-center gap-10">
              <Link className="text-sm font-semibold text-[#06B6D4]" href="/">Home</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/templates">Templates</Link>
              <Link className="text-sm font-semibold text-slate-600 hover:text-[#06B6D4] transition-colors duration-200" href="/score">Check Score</Link>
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

      {/* Hero Section */}
      <header className="relative min-h-[85vh] flex items-center overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(162,244,253,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.05),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#a2f4fd]/20 text-[#0e7490] text-xs font-bold uppercase tracking-wider border border-[#a2f4fd]/30">
                  ATS Optimized • DOCX Download • No Signup Required
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-8 tracking-tight text-slate-900">
                Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#a2f4fd] relative inline-block">Career Potential<span className="absolute bottom-2 left-0 w-full h-3 bg-[#a2f4fd]/30 -z-10"></span></span> with AI Confidence
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
                Step into your next interview with ease. Our empathetic AI optimizes your resume to match your dream role, making job searching feel like a breeze.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link href="/builder">
                  <button className="w-full sm:w-auto bg-[#a2f4fd] text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-[#a2f4fd]/50 hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg focus:ring-2 focus:ring-[#a2f4fd] outline-none">
                    Build My Resume
                  </button>
                </Link>
                <button className="flex-1 sm:flex-none bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] focus:ring-2 focus:ring-[#a2f4fd] outline-none">
                  How to Use 
                </button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative z-10 bg-white rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(162,244,253,0.3)] p-6 border border-slate-200 transform translate-x-4 rotate-1 transition-all duration-700 hover:rotate-0 hover:translate-x-0 group">
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800" 
                  alt="Resume Mockup" 
                  className="rounded-[1.5rem] shadow-inner w-full h-auto object-cover"
                />
                <div className="absolute -bottom-8 -left-8 bg-white p-5 rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-4 animate-bounce">
                  <div className="bg-[#a2f4fd] text-slate-900 p-2.5 rounded-xl shadow-lg shadow-[#a2f4fd]/20">
                    <span className="material-symbols-outlined text-2xl font-bold">check_circle</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">ATS Score: 98%</p>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Optimized</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[120%] bg-[#a2f4fd]/10 blur-[120px] -z-10 rounded-full group-hover:bg-[#a2f4fd]/20 transition-colors"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Templates Section */}
      <section id="templates" className="py-32 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight text-slate-900">Choose Your Success Blueprint</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">Every template we offer is 100% ATS-friendly, hand-crafted to pass the bots and impress the humans.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                id: 'modern',
                name: 'The Modern Professional', 
                desc: 'The gold standard for tech, creative, and modern industries. Bold but clean.', 
                color: 'bg-[#a2f4fd]/20',
                image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=400'
              },
              { 
                id: 'executive',
                name: 'The Executive Serif', 
                desc: 'A classic, authoritative design for senior leadership, law, and finance roles.', 
                color: 'bg-slate-100',
                image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400'
              },
              { 
                id: 'minimal',
                name: 'The Clean Minimalist', 
                desc: 'Focus purely on your impact. Perfect for those who let their work speak for itself.', 
                color: 'bg-indigo-50/30',
                image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=400'
              },
              { 
                id: 'compact',
                name: 'The Data Compact', 
                desc: 'Designed for high-impact metrics and extensive experience. Every pixel counts.', 
                color: 'bg-cyan-50/30',
                image: 'https://images.unsplash.com/photo-1507206130118-b5907f817163?auto=format&fit=crop&q=80&w=400'
              }
            ].map((t, i) => (
              <div key={i} className="group relative bg-white rounded-3xl p-4 border border-slate-200 hover:border-[#a2f4fd] transition-all hover:shadow-2xl hover:shadow-[#a2f4fd]/10 overflow-hidden">
                <div className={`${t.color} rounded-2xl aspect-[3/4] mb-6 overflow-hidden relative`}>
                  <img 
                    src={t.image} 
                    alt={t.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                    <Link href={`/builder?template=${t.id}`}>
                      <button className="bg-white text-slate-900 px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all">
                        Use Template
                      </button>
                    </Link>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2 px-2">{t.name}</h4>
                <p className="text-sm text-slate-500 leading-relaxed px-2 line-clamp-2">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section id="how-to-use" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight text-slate-900">Your Path to Success is Simple</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">We've removed the hurdles so you can focus on landing that dream offer.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-10 rounded-2xl bg-white border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 group">
              <div className="size-16 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center mb-8 transition-all group-hover:bg-[#a2f4fd] group-hover:text-slate-900 group-hover:shadow-lg group-hover:shadow-[#a2f4fd]/30">
                <span className="material-symbols-outlined text-3xl">upload_file</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-900 tracking-tight">1. Upload Resume</h3>
              <p className="text-slate-600 text-base leading-relaxed">Drag and drop your current CV. Our AI parses your history with precision.</p>
            </div>
            <div className="p-10 rounded-2xl bg-white border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 group">
              <div className="size-16 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center mb-8 transition-all group-hover:bg-[#a2f4fd] group-hover:text-slate-900 group-hover:shadow-lg group-hover:shadow-[#a2f4fd]/30">
                <span className="material-symbols-outlined text-3xl">edit_note</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-900 tracking-tight">2. Target the Role</h3>
              <p className="text-slate-600 text-base leading-relaxed">Paste the job description. We align your skills with the employer's specific needs.</p>
            </div>
            <div className="p-10 rounded-2xl bg-white border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 group">
              <div className="size-16 rounded-2xl bg-[#a2f4fd]/20 text-[#0e7490] flex items-center justify-center mb-8 transition-all group-hover:bg-[#a2f4fd] group-hover:text-slate-900 group-hover:shadow-lg group-hover:shadow-[#a2f4fd]/30">
                <span className="material-symbols-outlined text-3xl">auto_fix_high</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-900 tracking-tight">3. Get Optimized</h3>
              <p className="text-slate-600 text-base leading-relaxed">Download a polished, ATS-optimized version ready for top-tier applications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools/Features */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight text-slate-900">Tools Designed for Your Empowerment</h2>
            <p className="text-xl text-slate-600 leading-relaxed">We don't just build resumes; we build confidence for modern job seekers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'target', title: 'Keyword Harmony', desc: 'Seamlessly blend essential industry keywords into your natural experience narrative.' },
              { icon: 'brush', title: 'Elegant Formatting', desc: 'Clean, parser-friendly layouts that look beautiful to both AI and human eyes.' },
              { icon: 'psychology', title: 'Job-Match Intelligence', desc: 'Tailor every bullet point automatically to reflect exactly what the hiring team seeks.' },
              { icon: 'mark_email_read', title: 'Empathetic Cover Letters', desc: 'Generate custom narratives that tell your unique story with heart and professionalism.' },
              { icon: 'description', title: 'Full Creative Control', desc: "Get editable DOCX files. It's your career, you should always have the final say." },
              { icon: 'bolt', title: 'Instant Transformation', desc: "Go from 'worried applicant' to 'top candidate' in less than 60 seconds." }
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 hover:border-[#a2f4fd]/50 transition-all hover:shadow-md hover:-translate-y-1 group">
                <div className="bg-[#a2f4fd]/20 w-fit p-4 rounded-xl text-[#0e7490] group-hover:bg-[#a2f4fd] group-hover:text-slate-900 transition-all duration-300">
                  <span className="material-symbols-outlined text-3xl font-semibold">{f.icon}</span>
                </div>
                <div className="mt-8">
                  <h4 className="text-2xl font-semibold mb-3 text-slate-900 tracking-tight">{f.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="mission" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold mb-20 tracking-tight text-center text-slate-900">Empowering Every Career Path</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: 'school', title: 'Fresh Grads' },
              { icon: 'insights', title: 'Analysts' },
              { icon: 'terminal', title: 'Developers' },
              { icon: 'palette', title: 'Creatives' },
              { icon: 'public', title: 'Global Seekers' }
            ].map((c, i) => (
              <div key={i} className="p-10 rounded-2xl border border-slate-100 bg-slate-50/50 text-center transition-all hover:shadow-md hover:-translate-y-1 hover:bg-white hover:border-[#a2f4fd]/30 group flex flex-col items-center gap-6">
                <span className="material-symbols-outlined text-[#06B6D4] text-5xl group-hover:scale-110 transition-transform duration-300">{c.icon}</span>
                <h5 className="font-semibold text-slate-900 text-lg tracking-tight">{c.title}</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ATS */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-16 rounded-[2rem] shadow-sm border border-slate-200 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 size-64 bg-[#a2f4fd]/20 blur-[80px] -z-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-10 tracking-tight text-slate-900">What is an ATS-Friendly Resume?</h2>
            <div className="text-slate-600 space-y-8 text-xl leading-relaxed max-w-3xl mx-auto">
              <p>
                Think of an <span className="text-[#06B6D4] font-semibold">Applicant Tracking System (ATS)</span> as a digital librarian that helps recruiters organize the thousands of applications they receive. Most modern companies use these systems to ensure they find the right match for every role.
              </p>
              <p>
                An <span className="font-semibold text-slate-900 border-b-2 border-[#a2f4fd]/30 pb-1">ATS-friendly resume</span> is simply one that speaks the librarian's language. By using clean structures and the right keywords from the job description, you ensure your qualifications are heard loud and clear.
              </p>
              <div className="pt-6">
                <Link href="/score">
                  <button className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto">
                    Check My ATS Score Now
                    <span className="material-symbols-outlined">analytics</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold mb-20 tracking-tight text-center text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: 'How does the magic happen?', a: "Our approachable AI analyzes the job's core needs and cross-references them with your unique journey, highlighting the skills that make you the perfect fit." },
              { q: 'Is this really free to start?', a: "Yes! We believe everyone deserves a fair shot at their dream job. Our basic optimization tools are free to use with no strings attached." },
              { q: 'Will my data be safe?', a: "Your privacy is our priority. We only process your data to help you succeed and never store your documents longer than necessary." }
            ].map((f, i) => (
              <details key={i} className="group bg-white rounded-xl p-8 transition-all border border-slate-200" open={i === 0}>
                <summary className="flex justify-between items-center font-semibold text-xl cursor-pointer list-none text-slate-900 tracking-tight group-open:text-[#06B6D4]">
                  <span>{f.q}</span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform text-[#06B6D4] text-3xl font-semibold">expand_more</span>
                </summary>
                <div className="mt-6 text-slate-600 leading-relaxed text-lg">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-16 lg:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] bg-[#a2f4fd] rounded-full blur-[120px] mix-blend-overlay"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-semibold text-white mb-10 tracking-tight leading-tight">Ready for a Stress-Free <br className="hidden md:block" /> Job Search?</h2>
            <p className="text-slate-300 text-xl mb-14 max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of confident job seekers who unlocked their potential with ATSvolution. Your next adventure starts here.
            </p>
            <Link href="/builder">
              <button className="bg-[#a2f4fd] text-slate-900 px-14 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:scale-105 transition-all active:scale-95">
                Start Building for Free
              </button>
            </Link>
          </div>
        </div>
      </section>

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
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="/builder">Check Score</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-sm mb-8 text-slate-900 uppercase tracking-widest">Company</h6>
              <ul className="space-y-5">
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">About Us</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Contact</Link></li>
                <li><Link className="text-slate-600 hover:text-[#06B6D4] transition-colors font-medium text-sm" href="#">Careers</Link></li>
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
