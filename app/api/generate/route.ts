import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription, template = "modern", linkedinUrl = "" } = await req.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: "Resume text and job description are required" },
        { status: 400 }
      );
    }

    let styleInstruction = "";
    if (template === "executive") {
      styleInstruction = 'Follow the "Executive" professional style: classic, authoritative, and traditional. Use conservative spacing and formal tone.';
    } else if (template === "minimal") {
      styleInstruction = 'Follow the "Minimalist" style: extremely clean, whitespace-focused, and essentialist. Only include high-impact information.';
    } else if (template === "compact") {
      styleInstruction = 'Follow the "Data Compact" style: density-focused, metrics-heavy, and information-rich. Use efficient spacing to fit deep experience.';
    } else {
      styleInstruction = 'Follow the "FlowCV" professional style: clean, modern, and structured.';
    }

    const prompt = `
You are an expert HR professional and ATS optimization specialist.

Rewrite the following resume to be fully ATS-friendly and tailored for this job.
${styleInstruction}

CRITICAL INSTRUCTIONS:
1. QUANTIFY IMPACT: This is the most important rule. For every responsibility or achievement, use numbers, percentages, dollar amounts, or timeframes. Show EXACTLY what was achieved (e.g., "Increased sales by 20%" instead of "Helped with sales").
2. NO REPETITION: STRICTLY avoid using the same action verbs or industry keywords repeatedly. Do not start multiple bullet points with the same word (e.g., don't use "Managed" more than once). Use a diverse range of high-impact synonyms and active verbs (e.g., "Orchestrated," "Spearheaded," "Catalyzed," "Engineered," "Pioneered," "Architected") to demonstrate strong linguistic understanding and leadership.
3. PERFECT SPELLING AND GRAMMAR: The final document must be 100% error-free. Ensure professional tone and impeccable syntax throughout.
4. PROFESSIONAL SUMMARY: Add a "PROFESSIONAL SUMMARY" section right after the contact info. In this section, write 3-4 sentences explaining why the candidate is a PERFECT fit for this specific job, highlighting key skills and experiences that match the job description.
5. KEYWORD TARGETING: Focus HEAVILY on the keywords and requirements mentioned in the Job Description. Ensure the skills and experience descriptions use the same terminology as the job posting to maximize ATS score.

Formatting rules for the resumeText:
1. Use "# NAME" for the top header (Uppercase).
2. Use "CONTACT: email | phone | location${linkedinUrl ? ` | ${linkedinUrl}` : ""}" for the second line. Ensure all contact details are extracted from the original resume or provided.
3. Use "## SECTION NAME" for section headers (e.g., ## PROFESSIONAL SUMMARY, ## EDUCATION, ## EXPERIENCE, ## PROJECTS). All section headers must be UPPERCASE.
4. For each entry in Experience or Education:
   - Use "### **Role/Degree** | *Entity/School*"
   - Use "DATE: *Start Date – End Date*" on the next line.
   - Use "- Bullet points" for achievements.
5. Use "**Bold**" for emphasis and "*Italics*" for minor details.

Resume to rewrite:
${resumeText}

Job Description:
${jobDescription}

Return the answer strictly in this JSON format:
{
 "resumeText": "...",
 "coverLetter": "..."
}
`;

    const data = await callAI(prompt);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error generating resume/cover letter:", error);
    return NextResponse.json(
      { error: "Failed to generate content: " + error.message },
      { status: 500 }
    );
  }
}
