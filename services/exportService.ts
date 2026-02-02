
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import pptxgen from "pptxgenjs";
import { saveAs } from "file-saver";

export const exportToDocx = async (title: string, content: string) => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: title,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),
          ...content.split('\n').map(line => {
            if (line.startsWith('###')) {
               return new Paragraph({
                text: line.replace('###', '').trim(),
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 200, after: 100 },
              });
            }
            if (line.startsWith('##')) {
               return new Paragraph({
                text: line.replace('##', '').trim(),
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 },
              });
            }
            return new Paragraph({
              children: [new TextRun(line)],
              spacing: { after: 120 },
            });
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${title}.docx`);
};

export const exportToPptx = async (title: string, content: string) => {
  const pres = new pptxgen();
  
  // Title Slide
  const slide1 = pres.addSlide();
  slide1.addText(title, { x: 1, y: 1, w: 8, h: 2, fontSize: 36, bold: true, align: 'center', color: '363636' });
  slide1.addText("E-Grammar Master Pro - AI Powered Learning", { x: 1, y: 3, w: 8, h: 1, fontSize: 18, italic: true, align: 'center', color: '666666' });

  // Content Slides - Grouping by headings if possible
  const sections = content.split('\n## ');
  sections.forEach((section, index) => {
    if (index === 0 && !section.startsWith('##')) return; // Skip title if already handled
    
    const lines = section.split('\n');
    const header = lines[0].replace('##', '').trim();
    const body = lines.slice(1).join('\n').trim();

    if (header) {
      const slide = pres.addSlide();
      slide.addText(header, { x: 0.5, y: 0.5, w: 9, h: 1, fontSize: 28, bold: true, color: '003366' });
      slide.addText(body, { x: 0.5, y: 1.5, w: 9, h: 4, fontFace: 'Arial', fontSize: 16, color: '333333', bullet: true });
    }
  });

  pres.writeFile({ fileName: `${title}.pptx` });
};
