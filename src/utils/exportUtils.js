import ExcelJS from 'exceljs';
import jsPDF from 'jspdf';

/**
 * Export table data as an Excel (.xlsx) file using ExcelJS.
 *
 * @param {string[]} headers   - Column header labels
 * @param {Array[]}  rows      - 2-D array of row values
 * @param {string}   filename  - Output filename (without extension)
 */
export async function exportToExcel(headers, rows, filename = 'export') {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'PerformIQ+';
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet('Data');

  // ── Header row ────────────────────────────────────────────────────────────
  worksheet.columns = headers.map((header, i) => {
    const maxLen = Math.max(
      String(header).length,
      ...rows.map(r => String(r[i] ?? '').length)
    );
    return {
      header,
      key: `col_${i}`,
      width: Math.min(maxLen + 4, 40),
    };
  });

  // Style the header row
  const headerRow = worksheet.getRow(1);
  headerRow.eachCell(cell => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1E3A8A' }, // deep blue
    };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = {
      bottom: { style: 'thin', color: { argb: 'FFAAAAAA' } },
    };
  });
  headerRow.height = 22;

  // ── Data rows ─────────────────────────────────────────────────────────────
  rows.forEach((row, rIdx) => {
    const dataRow = worksheet.addRow(
      headers.reduce((acc, _, i) => {
        acc[`col_${i}`] = row[i] ?? '';
        return acc;
      }, {})
    );

    // Alternating row fill
    const bgColor = rIdx % 2 === 0 ? 'FFF4F8FF' : 'FFFFFFFF';
    dataRow.eachCell({ includeEmpty: true }, cell => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: bgColor },
      };
      cell.alignment = { vertical: 'middle', wrapText: false };
    });
  });

  // ── Write to buffer and trigger browser download ───────────────────────────
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${filename}.xlsx`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Export the full response as a structured text/PDF document.
 * Sections: Narrative, Table, Insights, SQL
 */
export function exportToPDF(question) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentW = pageW - margin * 2;
  let y = margin;

  const checkPageBreak = (neededHeight = 20) => {
    if (y + neededHeight > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // Header gradient band
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, pageW, 60, 'F');
  doc.setFillColor(192, 57, 43);
  doc.rect(pageW * 0.7, 0, pageW * 0.3, 60, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('PerformIQ+ Analytics Report', margin, 38);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, 52);

  y = 80;

  // Question
  doc.setFillColor(248, 248, 245);
  doc.roundedRect(margin, y, contentW, 30, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(30, 58, 138);
  doc.text('Query', margin + 10, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(26, 26, 26);
  const promptLines = doc.splitTextToSize(question.prompt || '', contentW - 20);
  doc.text(promptLines, margin + 10, y + 24);
  y += 30 + promptLines.length * 11 + 16;

  // Narrative section
  if (question.narrative) {
    checkPageBreak(60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    doc.text('▶  Narrative Analysis', margin, y);
    y += 14;
    doc.setDrawColor(71, 85, 105);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + contentW, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(40, 40, 40);
    const narLines = doc.splitTextToSize(question.narrative, contentW);
    narLines.forEach(line => {
      checkPageBreak(13);
      doc.text(line, margin, y);
      y += 13;
    });
    y += 16;
  }

  // Table section
  if (question.tableData) {
    checkPageBreak(60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    doc.text('▶  Data Table', margin, y);
    y += 14;
    doc.setDrawColor(71, 85, 105);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + contentW, y);
    y += 8;

    const { headers, rows } = question.tableData;
    const colW = Math.min(contentW / headers.length, 120);
    const rowH = 18;

    // Header row
    checkPageBreak(rowH + 4);
    doc.setFillColor(232, 240, 251);
    doc.rect(margin, y, contentW, rowH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(26, 95, 168);
    headers.forEach((h, i) => {
      doc.text(String(h), margin + i * colW + 4, y + 12, { maxWidth: colW - 6 });
    });
    y += rowH;

    // Data rows
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    rows.forEach((row, rIdx) => {
      checkPageBreak(rowH + 4);
      if (rIdx % 2 === 0) {
        doc.setFillColor(244, 248, 255);
        doc.rect(margin, y, contentW, rowH, 'F');
      }
      doc.setTextColor(40, 40, 40);
      row.forEach((cell, cIdx) => {
        doc.text(String(cell ?? ''), margin + cIdx * colW + 4, y + 12, { maxWidth: colW - 6 });
      });
      y += rowH;
    });
    y += 16;
  }

  // Insights section
  if (question.structuredInsights?.length) {
    checkPageBreak(60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    doc.text('▶  Analytical Insights', margin, y);
    y += 14;
    doc.setDrawColor(71, 85, 105);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + contentW, y);
    y += 10;

    question.structuredInsights.forEach((insight) => {
      checkPageBreak(50);
      doc.setFillColor(248, 248, 245);
      const insightBlockH = 16 + doc.splitTextToSize(insight.description, contentW - 20).length * 12;
      doc.roundedRect(margin, y, contentW, insightBlockH + 8, 3, 3, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(insight.category?.toUpperCase() || '', margin + 8, y + 11);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(26, 26, 26);
      doc.text(insight.title || '', margin + 8, y + 22);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(60, 60, 60);
      const descLines = doc.splitTextToSize(insight.description || '', contentW - 20);
      doc.text(descLines, margin + 8, y + 34);

      y += insightBlockH + 14;
    });
    y += 8;
  }

  // SQL section
  if (question.sqlCode) {
    checkPageBreak(80);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    doc.text('▶  Generated SQL', margin, y);
    y += 14;
    doc.setDrawColor(71, 85, 105);
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + contentW, y);
    y += 8;

    doc.setFillColor(17, 24, 39);
    const sqlLines = doc.splitTextToSize(question.sqlCode, contentW - 24);
    const sqlBlockH = sqlLines.length * 13 + 16;
    checkPageBreak(sqlBlockH);
    doc.roundedRect(margin, y, contentW, sqlBlockH, 4, 4, 'F');
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(229, 231, 235);
    doc.text(sqlLines, margin + 12, y + 14);
    y += sqlBlockH + 16;
  }

  // Footer
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${totalPages} · PerformIQ+ Analytics`, margin, pageH - 20);
  }

  doc.save(`${question.shortLabel || 'report'}.pdf`);
}
