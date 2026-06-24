import { jsPDF } from "jspdf";
import { StoryData } from "../types";

export function exportStoryToPDF(story: StoryData) {
  // Create instance of jsPDF (A4 format, portrait, unit points)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;

  // Header Background Accent band (purple theme)
  doc.setFillColor(109, 40, 217); // rgb(109, 40, 217) - Purple-700
  doc.rect(0, 0, pageWidth, 90, "F");

  // Title on Header
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("LOGIC STUDIO", margin, 40);

  // Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("LAPORAN PRODUCTION SCRIPT & STORYBOARD PROMPTS", margin, 58);
  doc.text(`Dibuat: ${new Date(story.createdAt).toLocaleString("id-ID")}`, pageWidth - margin - 200, 40, { align: "right" });
  doc.text(`Plan: Pro Member`, pageWidth - margin - 200, 58, { align: "right" });

  // Metadata block (under header band)
  let y = 120;
  doc.setTextColor(31, 41, 55); // dark charcoal text
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Rincian Kampanye Video", margin, y);

  y += 20;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  // Draw metadata details in a nice clean 2-column layout
  const metadata = [
    { label: "Judul Konten:", val: story.title },
    { label: "Tema Konten:", val: story.theme },
    { label: "Topik Utama:", val: story.topic },
    { label: "Gaya Visual:", val: story.visualStyle },
    { label: "Karakter Utama:", val: story.consistentCharacter },
    { label: "Durasi Per Scene:", val: story.sceneDuration },
    { label: "Rasio Video:", val: story.videoRatio },
    { label: "Bahasa Script:", val: story.voiceoverLanguage },
  ];

  metadata.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const xPos = margin + col * (pageWidth / 2 - margin);
    const yPos = y + row * 20;

    doc.setFont("helvetica", "bold");
    doc.text(item.label, xPos, yPos);
    
    // Auto wrap value text if too long
    doc.setFont("helvetica", "normal");
    const valText = doc.splitTextToSize(item.val || "Tidak ditentukan", (pageWidth / 2) - margin - 30);
    doc.text(valText, xPos + 100, yPos);
  });

  y += 90;

  // Draw Horizontal Separator
  doc.setDrawColor(229, 231, 235); // border gray
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  // Storyline summary
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Ringkasan Cerita (Storyline):", margin, y);
  y += 15;
  doc.setFont("helvetica", "oblique");
  doc.setFontSize(10);
  const storyLineText = doc.splitTextToSize(story.storyline || "Tidak ada ringkasan.", pageWidth - 2 * margin);
  doc.text(storyLineText, margin, y);
  y += storyLineText.length * 15 + 15;

  // Section: Scenes
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Storyboard & Scene Breakdown", margin, y);
  y += 20;

  // Draw each scene card
  story.scenes.forEach((scene, i) => {
    // Check page overflow
    if (y + 160 > pageHeight) {
      doc.addPage();
      y = 40; // reset y on new page
      // Header band on new pages
      doc.setFillColor(109, 40, 217);
      doc.rect(0, 0, pageWidth, 40, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("LOGIC STUDIO - STORYBOARD REPORT (Lanjutan)", margin, 25);
      y = 70;
    }

    doc.setFillColor(243, 244, 246); // light gray card background
    doc.rect(margin, y, pageWidth - 2 * margin, 130, "F");

    // Left border accent for scene
    doc.setFillColor(139, 92, 246); // purple-500
    doc.rect(margin, y, 6, 130, "F");

    // Scene number and header inside card
    doc.setTextColor(109, 40, 217);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`SCENE ${scene.sceneNumber}`, margin + 15, y + 20);

    // Duration & camera movement badge
    doc.setTextColor(75, 85, 99);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Durasi: ${scene.duration || story.sceneDuration}   |   Kamera: ${scene.cameraMovement || "Default"}`, margin + 15, y + 35);

    // Voiceover section
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.text("Naskah Suara (Voiceover):", margin + 15, y + 55);
    doc.setFont("helvetica", "normal");
    const voText = doc.splitTextToSize(scene.voiceoverText, pageWidth - 2 * margin - 40);
    doc.text(voText, margin + 15, y + 68);

    // Prompt section
    doc.setFont("helvetica", "bold");
    doc.text("Prompt Visual (AI Prompt):", margin + 15, y + 92);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(55, 65, 81);
    const prText = doc.splitTextToSize(scene.visualPrompt, pageWidth - 2 * margin - 40);
    doc.text(prText, margin + 15, y + 104);

    // SFX Section
    doc.setFont("helvetica", "bold");
    doc.setTextColor(139, 92, 246);
    doc.text(`Sound Effect: "${scene.soundEffectText || "Neutral"}"`, margin + 15, y + 120);

    y += 145; // spacer between scene cards
  });

  // Footer page number and branding
  const totalPages = doc.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Halaman ${i} dari ${totalPages}  |  Dibuat secara otomatis oleh Logic Studio AI`,
      pageWidth / 2,
      pageHeight - 20,
      { align: "center" }
    );
  }

  // Save the PDF
  const filename = `${story.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_storyboard_report.pdf`;
  doc.save(filename);
}
