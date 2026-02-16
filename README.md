# ATSvolution – AI-Powered ATS Resume Builder

**ATSvolution** is a modern, AI-driven platform designed to help job seekers bypass Applicant Tracking Systems (ATS) and land more interviews. By leveraging the power of **Llama 3.3 70B** and intelligent document parsing, ATSvolution transforms generic resumes into high-impact, keyword-optimized career documents tailored to specific job descriptions.

---

## 🚀 Key Features

### 1. AI Resume Builder
The core engine that takes your existing resume and a target job description to generate a fully optimized, professional resume. It focuses on:
*   **Keyword Alignment:** Automatically identifies and integrates industry-specific keywords.
*   **Quantified Achievements:** Rephrases experiences to highlight measurable impact (metrics, percentages, results).
*   **Role Tailoring:** Adjusts the tone and summary to match the employer's specific needs.

### 2. ATS Score Checker
A powerful diagnostic tool that provides immediate feedback on your current resume:
*   **Overall Score (0-100%):** A realistic estimate of how well your resume performs against digital filters.
*   **Strengths & Weaknesses:** Detailed AI analysis of what you're doing right and where you're failing.
*   **Elite Optimization:** For high-scoring resumes, it provides "1% gain" tips to reach perfection.

### 3. AI Cover Letter Generator
Generates empathetic, professional cover letters that tell your unique story while maintaining a perfect link to the job requirements.

### 4. Professional ATS Templates
A collection of 100% ATS-friendly templates designed to be readable by both machines and humans:
*   **Modern Professional:** Tech & Creative industries.
*   **Executive Serif:** Leadership & Formal roles.
*   **Clean Minimalist:** Focused purely on impact.
*   **Data Compact:** Metric-heavy for experienced pros.

### 5. Rich DOCX Export
Downloads are provided in **DOCX** format—the gold standard for ATS compatibility—with professional formatting, uppercase headers, and clean structures.

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **AI Engine:** [Groq SDK](https://groq.com/) (using **Llama 3.3 70B Versatile**)
*   **PDF Parsing:** [pdfjs-dist](https://github.com/mozilla/pdf.js) (stable browser/server-side parsing)
*   **Docx Generation:** [docx](https://docx.js.org/)
*   **Typography:** [Google Roboto](https://fonts.google.com/specimen/Roboto) via `next/font`

---

## 🏗️ How It Works

1.  **Upload:** Users upload their existing resume in PDF format.
2.  **Parse:** The system extracts raw text using a stable PDF.js implementation.
3.  **Analyze:** The AI (Llama 3.3) analyzes the resume against a user-provided job description.
4.  **Optimize:** The AI rewrites the content, ensuring it matches ATS requirements and recruiter expectations.
5.  **Export:** The optimized content is formatted into a professional DOCX file for download.

---

## 🚦 Getting Started

### Prerequisites
*   Node.js (v18 or higher)
*   A Groq API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Saleem-144/Resumify.git
   cd resumify
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 License
This project is private and intended for career empowerment. All rights reserved.
