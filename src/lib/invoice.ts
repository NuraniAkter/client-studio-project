import { jsPDF } from "jspdf";
import type { Booking } from "@/types/studio";

export function generateBookingInvoicePDF(booking: Booking) {
  const doc = new jsPDF();

  // Header band
  doc.setFillColor(24, 24, 27);
  doc.rect(0, 0, 210, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("StudioSpace", 20, 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(212, 212, 216);
  doc.text("OFFICIAL PRODUCTION BOOKING INVOICE", 20, 30);

  doc.setTextColor(245, 158, 11);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`STATUS: ${booking.status.toUpperCase()}`, 145, 24);

  // Invoice meta
  doc.setTextColor(39, 39, 42);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Reference:", 20, 56);
  doc.setFont("helvetica", "normal");
  doc.text(`INV-${booking._id.slice(-8).toUpperCase()}`, 62, 56);

  doc.setFont("helvetica", "bold");
  doc.text("Issued Date:", 20, 63);
  doc.setFont("helvetica", "normal");
  doc.text(new Date(booking.createdAt).toLocaleDateString(), 62, 63);

  // Creator & Host Info
  doc.setDrawColor(228, 228, 231);
  doc.line(20, 72, 190, 72);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Billed To (Creator)", 20, 82);
  doc.text("Studio Host", 115, 82);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(booking.userName || "Creator", 20, 90);
  doc.text(booking.userEmail, 20, 96);

  doc.text(booking.ownerName || "Studio Host", 115, 90);
  doc.text(booking.ownerEmail, 115, 96);

  // Studio & Schedule Details
  doc.setFillColor(244, 244, 245);
  doc.roundedRect(20, 108, 170, 38, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(booking.studioTitle, 26, 118);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Category: ${booking.studioCategory}  |  Location: ${booking.studioLocation}`, 26, 126);
  doc.text(
    `Shoot Date: ${booking.date}  |  Slot: ${booking.startTime} - ${booking.endTime} (${booking.hours} hrs)`,
    26,
    134
  );

  // Line Items Table
  let y = 164;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Description", 20, y);
  doc.text("Qty / Rate", 118, y);
  doc.text("Amount", 170, y);
  doc.line(20, y + 3, 190, y + 3);

  y += 12;
  doc.setFont("helvetica", "normal");
  const studioSubtotal = Number((booking.hours * booking.hourlyRate).toFixed(2));
  doc.text(`Studio Rental (${booking.studioTitle})`, 20, y);
  doc.text(`${booking.hours} hrs x $${booking.hourlyRate}/hr`, 118, y);
  doc.text(`$${studioSubtotal.toFixed(2)}`, 170, y);

  y += 10;
  doc.text("Refundable Security Deposit", 20, y);
  doc.text("Flat Hold", 118, y);
  doc.text(`$${Number(booking.securityDeposit).toFixed(2)}`, 170, y);

  y += 8;
  doc.line(20, y, 190, y);

  y += 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Total Production Value", 20, y);
  doc.text(`$${Number(booking.totalAmount).toFixed(2)}`, 170, y);

  if (booking.notes) {
    y += 18;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Production Notes:", 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(booking.notes.slice(0, 140), 20, y + 7);
  }

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(113, 113, 122);
  doc.text(
    "Protected by StudioSpace Host Guarantee & Creator Support. Questions? support@studiospace.dev",
    20,
    278
  );

  doc.save(`StudioSpace-Invoice-${booking._id.slice(-8)}.pdf`);
}
