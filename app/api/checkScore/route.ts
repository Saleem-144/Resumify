import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert ATS (Applicant Tracking System) analyst and recruiter. 
Analyze the following resume text and provide a comprehensive ATS score and feedback.

CRITICAL INSTRUCTIONS:
1. SCORING SCALE:
   - 0-50%: Poorly formatted, generic, missing major sections, or contains spelling/grammar errors.
   - 51-75%: Good content but lacks quantified achievements (numbers/metrics) or specific industry keywords.
   - 76-89%: Professional and well-structured, but uses repetitive language or lacks high-impact active verbs.
   - 90-100%: Elite, ATS-optimized, high impact with quantified data, perfectly keyword-targeted, and 100% error-free.

2. ANALYSIS CRITERIA:
   - QUANTIFYING IMPACT: Check if the user uses numbers, %, and $ to show results.
   - NO REPETITION: Check if the user repeats the same words (e.g., using "Managed" for every bullet point).
   - SPELLING & GRAMMAR: Check for any errors that would disqualify the candidate.

2. FEEDBACK STYLE:
   - If the score is < 85%, provide "Areas for Improvement" focused on structural and keyword fixes.
   - If the score is >= 85%, provide "Elite Optimization Tips" – small, high-level tweaks for 1% gains (e.g., "Add one more specific metric to your current role").
   - If the score is >= 95%, celebrate the achievement and confirm it is "Hire-Ready".

3. HONESTY: Be objective. If a resume is truly great, give it 95+. If it's a mess, give it 40.

Resume to analyze:
${resumeText}

Return the answer strictly in this JSON format:
{
 "score": number (0-100),
 "isOptimized": boolean (true if score >= 90),
 "feedback": {
   "strengths": ["...", "..."],
   "weaknesses": ["...", "..."],
   "missingKeywords": ["...", "..."]
 },
 "summary": "A 2-sentence summary. If the score is high, mention that it's an elite, ATS-ready document."
}
`;

    const data = await callAI(prompt);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error analyzing resume score:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume: " + error.message },
      { status: 500 }
    );
  }
}
