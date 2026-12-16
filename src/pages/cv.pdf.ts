import type { APIRoute } from 'astro';
import { buffer } from 'node:stream/consumers';
import PDFDocument from 'pdfkit';
import { conferenceActivity, education, profile, publications, research, scholarships, skills } from '../data/cv';
import { experiences, volunteerWorks } from '../data/professional';

interface Entry {
  title: string;
  organization: string;
  period: string;
  location?: string;
  adviser?: string;
  details: string[];
}

export const GET: APIRoute = async () => {
  const margin = 44;
  const ink = '#142238';
  const muted = '#44536a';
  const accent = '#155571';
  const doc = new PDFDocument({
    size: 'LETTER',
    margins: { top: margin, bottom: 54, left: margin, right: margin },
    bufferPages: true,
    info: {
      Title: `${profile.name} - Curriculum Vitae`,
      Author: profile.name,
      Subject: profile.headline
    }
  });

  const width = doc.page.width - margin * 2;
  const contentBottom = doc.page.height - doc.page.margins.bottom;

  const body = () => doc.font('Helvetica').fontSize(10).fillColor(ink);
  const place = (height: number) => {
    if (doc.y + height > contentBottom) doc.addPage();
  };

  function section(title: string) {
    place(72);
    doc.font('Helvetica-Bold').fontSize(12).fillColor(accent).text(title);
    const ruleY = doc.y + 2;
    doc.strokeColor('#bccbd6').lineWidth(0.6).moveTo(margin, ruleY).lineTo(margin + width, ruleY).stroke();
    doc.y = ruleY + 7;
  }

  function entry({ title, organization, period, location, adviser, details }: Entry, bulletList = true) {
    const metadata = [organization, period.replaceAll('–', '-'), location].filter(Boolean).join('  |  ');
    const paragraphs = adviser ? [`Adviser: ${adviser}`, ...details] : details;
    const titleHeight = doc.font('Helvetica-Bold').fontSize(10.5).heightOfString(title, { width });
    const metadataHeight = doc.font('Helvetica').fontSize(9.5).heightOfString(metadata, { width });
    const textWidth = bulletList ? width - 14 : width;
    const bodyHeight = paragraphs.reduce((height, text) => (
      height + body().heightOfString(text, { width: textWidth, lineGap: 1 })
    ), 0);
    place(titleHeight + metadataHeight + bodyHeight + 9);

    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(ink).text(title);
    doc.font('Helvetica').fontSize(9.5).fillColor(muted).text(metadata, { lineGap: 1.5 });
    if (adviser) body().text(`Adviser: ${adviser}`, { lineGap: 1 });
    if (bulletList) {
      body().list(details, { width, lineGap: 1, textIndent: 14, bulletRadius: 1.5 });
    } else {
      for (const detail of details) body().text(detail, { lineGap: 1 });
    }
    doc.moveDown(0.5);
  }

  function publication({title, citation, url}: { title: string; citation: string; url?: string }) {
    const titleHeight = doc.font('Helvetica-Bold').fontSize(10.5).heightOfString(title, { width });
    const citationHeight = body().heightOfString(citation, { width, lineGap: 1.5 });
    place(titleHeight + citationHeight + 8);
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(url ? accent : ink).text(title, { link: url, underline: Boolean(url) });
    body().text(citation, { lineGap: 1.5 }).moveDown(0.55);
  }

  doc.font('Helvetica-Bold').fontSize(29).fillColor(ink).text(profile.name);
  doc.font('Helvetica').fontSize(12).fillColor(accent).text(profile.headline, { lineGap: 3 });
  const currentLocation = experiences.find((experience) => experience.current)?.location;
  doc.fontSize(9.5).fillColor(muted).text(`${currentLocation ? `${currentLocation}  |  ` : ''}`, { continued: true });
  profile.links.forEach(({ label, url }, index) => {
    doc.fillColor(accent).text(label, { continued: true, link: new URL(url).href, underline: true });
    doc.fillColor(muted).text(index < profile.links.length - 1 ? '  |  ' : '\n', {
      continued: index < profile.links.length - 1,
      underline: false,
      link: null
    });
  });
  body().moveDown(0.4).text(profile.summary, { lineGap: 2 }).moveDown(0.7);

  section('Professional Experience');
  for (const experience of experiences) {
    entry({
      title: experience.role,
      organization: [experience.company, experience.partner].filter(Boolean).join(' / '),
      period: experience.period,
      location: experience.location,
      details: experience.highlights
    });
  }

  doc.addPage();
  section('Education');
  for (const degree of education) entry(degree, false);

  section('Research Experience');
  for (const position of research) entry(position);

  section('Technical Skills');
  for (const { area, tools } of skills) {
    doc.font('Helvetica-Bold').fontSize(10).fillColor(ink).text(`${area}: `, { continued: true });
    body().text(tools, { lineGap: 1.5 }).moveDown(0.3);
  }
  doc.moveDown(0.4);

  doc.addPage();
  section('Publications');
  for (const item of publications) publication(item);

  section('Conference Activity');
  for (const item of conferenceActivity) publication(item);

  section('Volunteer Work & Community');
  for (const work of volunteerWorks) {
    entry({ title: work.role, organization: work.organization, period: work.year, details: [work.description] }, false);
  }

  section('Scholarships');
  for (const scholarship of scholarships) entry(scholarship, false);

  const { start, count } = doc.bufferedPageRange();
  for (let index = start; index < start + count; index++) {
    doc.switchToPage(index);
    const footerY = contentBottom + 16;
    const pageNumber = `${index - start + 1} / ${count}`;
    doc.strokeColor('#d1dbe3').lineWidth(0.6).moveTo(margin, footerY).lineTo(margin + width, footerY).stroke();
    doc.font('Helvetica').fontSize(8.5).fillColor(muted)
      .text(`${profile.name}  |  Curriculum Vitae`, margin, footerY + 9, { lineBreak: false })
      .text(pageNumber, margin + width - doc.widthOfString(pageNumber), footerY + 9, { lineBreak: false });
  }

  doc.end();
  return new Response(new Uint8Array(await buffer(doc)), {
    headers: { 'Content-Type': 'application/pdf' }
  });
};
