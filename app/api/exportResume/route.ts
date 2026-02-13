import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, format = "docx" } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "Resume text is required" }, { status: 400 });
    }

    if (format === "docx") {
      const lines = resumeText.split("\n");
      const children: any[] = [];

      lines.forEach((line: string) => {
        const trimmed = line.trim();
        if (!trimmed) {
          children.push(new Paragraph({ spacing: { before: 100 } }));
          return;
        }

        // Improved text run parser to handle bold/italic and remove asterisks
        const parseTextRuns = (text: string) => {
          const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/);
          return parts.filter(p => p !== "").map(part => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return new TextRun({ text: part.slice(2, -2), bold: true });
            }
            if (part.startsWith("*") && part.endsWith("*")) {
              return new TextRun({ text: part.slice(1, -1), italic: true });
            }
            return new TextRun(part);
          });
        };

        if (trimmed.startsWith("# ")) {
          children.push(new Paragraph({
            text: trimmed.replace(/# |\*/g, "").toUpperCase(),
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
          }));
        } else if (trimmed.startsWith("CONTACT: ")) {
          children.push(new Paragraph({
            text: trimmed.replace(/CONTACT: |\*/g, ""),
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }));
        } else if (trimmed.startsWith("## ")) {
          children.push(new Paragraph({
            text: trimmed.replace(/## |\*/g, "").toUpperCase(),
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "06B6D4", space: 1, style: "single", size: 6 },
            },
            spacing: { before: 300, after: 150 },
          }));
        } else if (trimmed.startsWith("### ")) {
          const content = trimmed.replace("### ", "");
          const parts = content.split("|");
          const runs: TextRun[] = [];
          
          parts.forEach((part, index) => {
            const p = part.trim().replace(/\*/g, ""); // Clean all asterisks
            runs.push(new TextRun({ 
              text: p, 
              bold: index === 0, 
              italic: index === 1,
              size: 22,
            }));
            if (index < parts.length - 1) runs.push(new TextRun(" | "));
          });

          children.push(new Paragraph({ 
            children: runs, 
            spacing: { before: 150, after: 50 } 
          }));
        } else if (trimmed.startsWith("DATE: ")) {
          children.push(new Paragraph({
            children: [new TextRun({ 
              text: trimmed.replace(/DATE: |\*/g, ""), 
              italic: true, 
              color: "4B5563",
              size: 18,
            })],
            alignment: AlignmentType.LEFT,
            spacing: { after: 100 },
          }));
        } else if (trimmed.startsWith("- ")) {
          const bulletText = trimmed.slice(2);
          children.push(new Paragraph({
            children: parseTextRuns(bulletText),
            bullet: { level: 0 },
          }));
        } else {
          children.push(new Paragraph({ children: parseTextRuns(trimmed) }));
        }
      });

      const doc = new Document({
        sections: [{ children }],
      });

      const buffer = await Packer.toBuffer(doc);

      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": "attachment; filename=resume.docx",
        },
      });
    }

    return NextResponse.json({ error: "Invalid format requested" }, { status: 400 });
  } catch (error: any) {
    console.error("Error exporting resume:", error);
    return NextResponse.json(
      { error: "Failed to export resume: " + error.message },
      { status: 500 }
    );
  }
}
