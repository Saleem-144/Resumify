import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { resumeText, jobDescription } = await req.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: "Resume text and job description are required" },
        { status: 400 }
      );
    }

    const prompt = `
You are an expert HR professional and ATS optimization specialist.

Rewrite the following resume to be fully ATS-friendly and tailored for this job. 
Follow the "FlowCV" professional style: clean, modern, and structured.

CRITICAL INSTRUCTIONS:
1. Add a "PROFESSIONAL SUMMARY" section right after the contact info. In this section, write 3-4 sentences explaining why the candidate is a PERFECT fit for this specific job, highlighting key skills and experiences that match the job description.
2. Focus HEAVILY on the keywords and requirements mentioned in the Job Description. Ensure the skills and experience descriptions use the same terminology as the job posting to maximize ATS score.
3. Highlight specific achievements and quantify them where possible.

Formatting rules for the resumeText:
1. Use "# NAME" for the top header (Uppercase).
2. Use "CONTACT: email | phone | location" for the second line.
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

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content;

    if (!content) {
      throw new Error("No content received from AI model");
    }

    return NextResponse.json(JSON.parse(content));
  } catch (error: any) {
    console.error("Error generating resume/cover letter:", error);
    return NextResponse.json(
      { error: "Failed to generate content: " + error.message },
      { status: 500 }
    );
  }
}
