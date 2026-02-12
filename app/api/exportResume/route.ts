import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
// @ts-ignore
import html_to_pdf from "html-pdf-node";
import { marked } from "marked";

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
              bottom: { color: "2563EB", space: 1, style: "single", size: 6 },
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
    } else if (format === "pdf") {
      // Replicating the DOCX style in PDF (HTML)
      const lines = resumeText.split("\n");
      let htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            * { box-sizing: border-box; }
            body { 
              font-family: 'Arial', sans-serif; 
              line-height: 1.35; 
              padding: 40px 50px; 
              color: #000000; 
              font-size: 10.5pt;
              background: white;
            }
            .container {
              max-width: 850px;
              margin: 0 auto;
            }
            .header { text-align: center; margin-bottom: 5px; }
            h1 { 
              font-size: 22pt; 
              font-weight: bold; 
              margin: 0; 
              text-transform: uppercase; 
              color: #000;
            }
            .contact { 
              font-size: 10pt; 
              color: #333; 
              margin-top: 2px; 
              text-align: center;
              margin-bottom: 15px;
            }
            h2 { 
              font-size: 12pt; 
              font-weight: bold; 
              color: #2563eb; 
              text-transform: uppercase; 
              border-bottom: 1.5pt solid #2563eb; 
              padding-bottom: 2px; 
              margin-top: 18px; 
              margin-bottom: 8px;
            }
            .role-line { 
              font-weight: bold;
              font-size: 11pt;
              margin-top: 8px;
              margin-bottom: 2px;
            }
            .entity {
              font-weight: normal;
              font-style: italic;
            }
            .date { 
              font-style: italic; 
              color: #4b5563; 
              font-size: 9pt; 
              margin-bottom: 5px;
            }
            ul { margin: 4px 0 10px 20px; padding: 0; list-style-type: disc; }
            li { margin-bottom: 3px; color: #111; }
            strong { font-weight: bold; }
            em { font-style: italic; }
            p { margin: 0 0 8px 0; }
          </style>
        </head>
        <body>
          <div class="container">
      `;

      let inList = false;

      const cleanMD = (text: string) => {
        return text
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.*?)\*/g, "<em>$1</em>")
          .replace(/\*/g, ""); // Remove any stray asterisks
      };

      lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) {
          if (inList) { htmlContent += `</ul>`; inList = false; }
          return;
        }

        if (trimmed.startsWith("# ")) {
          htmlContent += `<div class="header"><h1>${trimmed.replace(/# |\*/g, "").toUpperCase()}</h1>`;
        } else if (trimmed.startsWith("CONTACT: ")) {
          htmlContent += `<div class="contact">${trimmed.replace(/CONTACT: |\*/g, "")}</div></div>`;
        } else if (trimmed.startsWith("## ")) {
          if (inList) { htmlContent += `</ul>`; inList = false; }
          htmlContent += `<h2>${trimmed.replace(/## |\*/g, "").toUpperCase()}</h2>`;
        } else if (trimmed.startsWith("### ")) {
          if (inList) { htmlContent += `</ul>`; inList = false; }
          const content = trimmed.replace("### ", "");
          const parts = content.split("|");
          let rolePart = parts[0] ? parts[0].trim().replace(/\*/g, "") : "";
          let entityPart = parts[1] ? parts[1].trim().replace(/\*/g, "") : "";
          
          htmlContent += `<div class="role-line">${rolePart}${entityPart ? ` | <span class="entity">${entityPart}</span>` : ""}</div>`;
        } else if (trimmed.startsWith("DATE: ")) {
          if (inList) { htmlContent += `</ul>`; inList = false; }
          htmlContent += `<div class="date">${trimmed.replace(/DATE: |\*/g, "")}</div>`;
        } else if (trimmed.startsWith("- ")) {
          const content = cleanMD(trimmed.slice(2));
          if (!inList) {
            htmlContent += `<ul>`;
            inList = true;
          }
          htmlContent += `<li>${content}</li>`;
        } else {
          if (inList) { htmlContent += `</ul>`; inList = false; }
          const content = cleanMD(trimmed);
          htmlContent += `<p>${content}</p>`;
        }
      });

      if (inList) htmlContent += `</ul>`;
      htmlContent += "</div></body></html>";

      const options = { format: "A4" };
      const file = { content: htmlContent };

      // html-pdf-node uses a Promise-based API for generatePdf
      const pdfBuffer = await html_to_pdf.generatePdf(file, options);

      return new NextResponse(pdfBuffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": "attachment; filename=resume.pdf",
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
