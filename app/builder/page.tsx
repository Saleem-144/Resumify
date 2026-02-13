"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";

export default function ResumeBuilder() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [generatedResume, setGeneratedResume] = useState("");
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
        }),
      });

      if (!generateResponse.ok) {
        throw new Error("Failed to generate content. Please try again.");
      }

      const data = await generateResponse.json();
      setGeneratedResume(data.resumeText || "");
      setGeneratedCoverLetter(data.coverLetter || "");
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
        body: JSON.stringify({ resumeText: generatedResume, format: "docx" }),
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
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-[#06B6D4] hover:underline flex items-center gap-2 font-medium">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Home
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight sm:text-5xl">
            AI Resume Builder
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Upload your resume and paste the job description to get an ATS-optimized version and a cover letter.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-8 border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Upload Resume (PDF only)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl hover:border-[#a2f4fd] transition-colors bg-slate-50/50">
                <div className="space-y-1 text-center">
                  <span className="material-symbols-outlined text-5xl text-slate-400 mb-2">upload_file</span>
                  <div className="flex text-sm text-slate-600 justify-center">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-transparent rounded-md font-semibold text-[#06B6D4] hover:text-[#06B6D4]/80 focus-within:outline-none"
                    >
                      <span>Upload a file</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        accept=".pdf"
                        className="sr-only"
                        onChange={handleFileChange}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PDF up to 10MB</p>
                  {file && (
                    <p className="mt-2 text-sm font-semibold text-emerald-600">
                      Selected: {file.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div>
              <label htmlFor="job-description" className="block text-sm font-semibold text-slate-700 mb-2">
                Job Description
              </label>
              <textarea
                id="job-description"
                rows={6}
                className="block w-full rounded-xl border-slate-200 border p-4 shadow-sm focus:border-[#a2f4fd] focus:ring-[#a2f4fd] sm:text-sm"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 rounded-lg text-sm text-red-600 border border-red-100">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-[#a2f4fd]/20 text-lg font-bold text-slate-900 bg-[#a2f4fd] hover:bg-[#a2f4fd]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#a2f4fd] transition-all ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Generate Resume"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        {(generatedResume || generatedCoverLetter) && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Optimized Resume */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide">New ATS Resume</h2>
                <textarea
                  readOnly
                  rows={20}
                  className="block w-full rounded-xl border-slate-200 bg-white p-4 shadow-sm focus:ring-2 focus:ring-[#a2f4fd] sm:text-sm font-mono text-slate-700"
                  value={generatedResume}
                />
                <div className="space-y-3">
                  <button
                    onClick={handleDownload}
                    disabled={loading}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-slate-900 bg-[#a2f4fd] hover:bg-[#a2f4fd]/90 transition-colors"
                  >
                    <span className="material-symbols-outlined mr-2">description</span>
                    Download Resume DOCX
                  </button>
                </div>
              </div>

              {/* Cover Letter */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wide">Cover Letter</h2>
                <textarea
                  readOnly
                  rows={20}
                  className="block w-full rounded-xl border-slate-200 bg-white p-4 shadow-sm focus:ring-2 focus:ring-[#a2f4fd] sm:text-sm font-mono text-slate-700"
                  value={generatedCoverLetter}
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedCoverLetter);
                    alert("Cover letter copied to clipboard!");
                  }}
                  className="w-full flex justify-center items-center py-3 px-4 border border-slate-200 rounded-xl shadow-sm text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-colors"
                >
                  <span className="material-symbols-outlined mr-2">content_copy</span>
                  Copy Cover Letter
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
