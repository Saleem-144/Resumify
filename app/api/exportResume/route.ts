import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, ExternalHyperlink } from "docx";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, format = "docx", template = "modern" } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "Resume text is required" }, { status: 400 });
    }

    // Template-specific styling (Sizes are in half-points: 24 = 12pt)
    const styles: any = {
      modern: {
        accent: "06B6D4",
        font: "Roboto",
        h1Size: 32, // 16pt
        h2Size: 22, // 11pt
        h2Border: true,
        spacing: 80,
        alignment: AlignmentType.LEFT,
        bodySize: 20, // 10pt
      },
      executive: {
        accent: "1E293B",
        font: "Times New Roman",
        h1Size: 30, // 15pt
        h2Size: 22, // 11pt
        h2Border: false,
        spacing: 120,
        alignment: AlignmentType.CENTER,
        bodySize: 21, // 10.5pt
      },
      minimal: {
        accent: "475569",
        font: "Arial",
        h1Size: 28, // 14pt
        h2Size: 20, // 10pt
        h2Border: false,
        spacing: 150,
        alignment: AlignmentType.LEFT,
        bodySize: 20, // 10pt
      },
      compact: {
        accent: "0891B2",
        font: "Calibri",
        h1Size: 24, // 12pt
        h2Size: 18, // 9pt
        h2Border: true,
        spacing: 40,
        alignment: AlignmentType.LEFT,
        bodySize: 18, // 9pt
      }
    };

    const currentStyle = styles[template] || styles.modern;

    if (format === "docx") {
      const lines = resumeText.split("\n");
      const children: any[] = [];

      // Improved text run parser to handle bold/italic and remove asterisks
      const parseTextRuns = (text: string) => {
        // Handle URLs in text
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|https?:\/\/[^\s]+)/);
        
        return parts.filter(p => p !== "").map(part => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return new TextRun({ text: part.slice(2, -2), bold: true, font: currentStyle.font, size: currentStyle.bodySize });
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return new TextRun({ text: part.slice(1, -1), italics: true, font: currentStyle.font, size: currentStyle.bodySize });
          }
          if (part.match(urlRegex)) {
            return new ExternalHyperlink({
              children: [
                new TextRun({
                  text: part,
                  style: "Hyperlink",
                  color: "0563C1",
                  underline: {},
                  font: currentStyle.font,
                  size: currentStyle.bodySize,
                }),
              ],
              link: part,
            });
          }
          return new TextRun({ text: part, font: currentStyle.font, size: currentStyle.bodySize });
        });
      };

      lines.forEach((line: string) => {
        const trimmed = line.trim();
        if (!trimmed) {
          children.push(new Paragraph({ spacing: { before: currentStyle.spacing } }));
          return;
        }

        if (trimmed.startsWith("# ")) {
          children.push(new Paragraph({
            children: [
              new TextRun({
                text: trimmed.replace(/# |\*/g, "").toUpperCase(),
                bold: true,
                size: currentStyle.h1Size,
                font: currentStyle.font,
              })
            ],
            alignment: currentStyle.alignment,
            spacing: { after: 120 },
          }));
        } else if (trimmed.startsWith("CONTACT: ")) {
          const contactLine = trimmed.replace("CONTACT: ", "");
          const contactParts = contactLine.split("|").map(p => p.trim());
          
          // Separate LinkedIn if present
          const linkedin = contactParts.find(p => p.toLowerCase().includes("linkedin.com"));
          const otherContacts = contactParts.filter(p => !p.toLowerCase().includes("linkedin.com"));

          // Main contact line
          children.push(new Paragraph({
            children: [
              new TextRun({ 
                text: otherContacts.join(" | "),
                font: currentStyle.font,
                size: currentStyle.bodySize - 2, // Slightly smaller contact info
              })
            ],
            alignment: currentStyle.alignment,
            spacing: { after: 40 },
          }));

          // LinkedIn line (if present)
          if (linkedin) {
            children.push(new Paragraph({
              children: [
                new ExternalHyperlink({
                  children: [
                    new TextRun({
                      text: linkedin,
                      color: "0563C1",
                      underline: {},
                      font: currentStyle.font,
                      size: currentStyle.bodySize - 2,
                    }),
                  ],
                  link: linkedin.startsWith("http") ? linkedin : `https://${linkedin}`,
                })
              ],
              alignment: currentStyle.alignment,
              spacing: { after: 120 },
            }));
          }
        } else if (trimmed.startsWith("## ")) {
          const borderStyle = currentStyle.h2Border ? {
            bottom: { color: currentStyle.accent, space: 1, style: BorderStyle.SINGLE, size: 6 },
          } : undefined;

          children.push(new Paragraph({
            children: [
              new TextRun({
                text: trimmed.replace(/## |\*/g, "").toUpperCase(),
                bold: true,
                size: currentStyle.h2Size,
                font: currentStyle.font,
                color: currentStyle.accent !== "1E293B" ? currentStyle.accent : undefined, // Accent color for headers unless executive
              })
            ],
            border: borderStyle,
            spacing: { before: 240, after: 120 },
          }));
        } else if (trimmed.startsWith("### ")) {
          const content = trimmed.replace("### ", "");
          const parts = content.split("|");
          const runs: any[] = [];
          
          parts.forEach((part, index) => {
            const p = part.trim().replace(/\*/g, ""); 
            runs.push(new TextRun({ 
              text: p, 
              bold: index === 0, 
              italics: index === 1,
              size: currentStyle.bodySize + 1, // Slightly larger than body for sub-headings
              font: currentStyle.font,
            }));
            if (index < parts.length - 1) runs.push(new TextRun({ text: " | ", font: currentStyle.font }));
          });

          children.push(new Paragraph({ 
            children: runs, 
            spacing: { before: 120, after: 40 } 
          }));
        } else if (trimmed.startsWith("DATE: ")) {
          children.push(new Paragraph({
            children: [new TextRun({ 
              text: trimmed.replace(/DATE: |\*/g, ""), 
              italics: true, 
              color: "4B5563",
              size: currentStyle.bodySize - 2,
              font: currentStyle.font,
            })],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }));
        } else if (trimmed.startsWith("- ")) {
          const bulletText = trimmed.slice(2);
          children.push(new Paragraph({
            children: parseTextRuns(bulletText),
            bullet: { level: 0 },
          }));
        } else {
          children.push(new Paragraph({ 
            children: parseTextRuns(trimmed),
            alignment: trimmed.length < 50 ? currentStyle.alignment : AlignmentType.LEFT 
          }));
        }
      });

      const doc = new Document({
        styles: {
          default: {
            document: {
              run: {
                font: currentStyle.font,
                size: currentStyle.bodySize,
              },
            },
          },
        },
        sections: [{ children }],
      });

      const buffer = await Packer.toBuffer(doc);

      return new NextResponse(buffer as any, {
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
