import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { formatCurrency } from './formatCurrency'
import { amountToWords } from './numberToWords'
import { companyConfig } from '../data/companyConfig'

export function generatePayslipPDF(payslipData) {
  const { employee, month, year, earnings, deductions, totalEarnings, totalDeductions, netPay } = payslipData
  const doc = new jsPDF('p', 'mm', 'a4')
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 15
  let y = 20

  // Company Header
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text(companyConfig.name, pageWidth / 2, y, { align: 'center' })
  y += 7

  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  const addressLines = companyConfig.address.split('\n')
  addressLines.forEach((line) => {
    doc.text(line, pageWidth / 2, y, { align: 'center' })
    y += 5
  })

  y += 5

  // Title
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`Pay Slip for the Month of ${month} ${year}`, pageWidth / 2, y, {
    align: 'center',
  })
  y += 8

  // Employee Info Table
  autoTable(doc, {
    startY: y,
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3, lineColor: [0, 0, 0], lineWidth: 0.2 },
    headStyles: { fillColor: false, textColor: [0, 0, 0], fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 28 },
      1: { cellWidth: 35 },
      2: { fontStyle: 'bold', cellWidth: 28 },
      3: { cellWidth: 50 },
      4: { fontStyle: 'bold', cellWidth: 20 },
      5: { cellWidth: 20 },
    },
    body: [
      [
        'Emp Code',
        employee.empCode,
        'Emp Name',
        { content: employee.empName, styles: { fontStyle: 'bold' } },
        '',
        '',
      ],
      [
        'Department',
        employee.department,
        'Cost Center',
        employee.costCenter || '-',
        'PF No.',
        employee.pfNo || '-',
      ],
      [
        'Location',
        employee.location,
        'Designation',
        employee.designation,
        'ESI No.',
        employee.esiNo || '-',
      ],
      [
        'Bank',
        employee.bank || '-',
        'Bank A/c No.',
        employee.bankAccNo || '-',
        'EPS No.',
        employee.epsNo || '-',
      ],
    ],
    margin: { left: margin, right: margin },
    didParseCell: function (data) {
      // First row: merge last two cells visually
      if (data.row.index === 0 && data.column.index >= 4) {
        data.cell.styles.fillColor = [255, 255, 255]
        data.cell.styles.lineWidth = 0.2
      }
    },
  })

  y = doc.lastAutoTable.finalY + 8

  // Earnings & Deductions Table
  const earningItems = [
    ['Basic', formatCurrency(earnings.basic)],
    ['HRA', formatCurrency(earnings.hra)],
    ['Special Allowance', formatCurrency(earnings.specialAllowance)],
    ['City Compensatory Allowance', formatCurrency(earnings.cca)],
  ]

  const deductionItems = [
    ['TDS', formatCurrency(deductions.tds)],
    ['Professional Tax', formatCurrency(deductions.professionalTax)],
    ['Provident Fund \u2013 ER', formatCurrency(deductions.pfER)],
    ['Provident Fund \u2013 EE', formatCurrency(deductions.pfEE)],
  ]

  const maxRows = Math.max(earningItems.length, deductionItems.length)
  const bodyRows = []

  for (let i = 0; i < maxRows; i++) {
    const earn = earningItems[i] || ['', '']
    const ded = deductionItems[i] || ['', '']
    bodyRows.push([earn[0], earn[1], ded[0], ded[1]])
  }

  // Add empty rows for spacing (to match the sample)
  bodyRows.push(['', '', '', ''])
  bodyRows.push(['', '', '', ''])

  autoTable(doc, {
    startY: y,
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3, lineColor: [0, 0, 0], lineWidth: 0.2 },
    head: [['Earnings', 'Amount', 'Deductions', 'Amount']],
    headStyles: {
      fillColor: false,
      textColor: [0, 0, 0],
      fontStyle: 'bold',
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
    },
    columnStyles: {
      0: { cellWidth: 55 },
      1: { cellWidth: 35, halign: 'right' },
      2: { cellWidth: 55 },
      3: { cellWidth: 35, halign: 'right' },
    },
    body: bodyRows,
    foot: [
      [
        { content: 'Total Earnings', styles: { fontStyle: 'bold' } },
        { content: formatCurrency(totalEarnings), styles: { fontStyle: 'bold', halign: 'right' } },
        { content: 'Total Deductions', styles: { fontStyle: 'bold' } },
        { content: formatCurrency(totalDeductions), styles: { fontStyle: 'bold', halign: 'right' } },
      ],
    ],
    footStyles: {
      fillColor: false,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
    },
    margin: { left: margin, right: margin },
  })

  y = doc.lastAutoTable.finalY

  // Net Pay
  autoTable(doc, {
    startY: y,
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3, lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [
        {
          content: `Net Pay   Rs. ${formatCurrency(netPay)}`,
          styles: { fontStyle: 'bold' },
        },
      ],
    ],
    columnStyles: { 0: { cellWidth: 180 } },
    margin: { left: margin, right: margin },
  })

  y = doc.lastAutoTable.finalY

  // Amount in Words
  autoTable(doc, {
    startY: y,
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 3, lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [
        {
          content: `In Words ${amountToWords(netPay)}`,
          styles: { fontStyle: 'bold' },
        },
      ],
    ],
    columnStyles: { 0: { cellWidth: 180 } },
    margin: { left: margin, right: margin },
  })

  y = doc.lastAutoTable.finalY

  // Note
  autoTable(doc, {
    startY: y,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 3, lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [
        {
          content: "Note: This is computer generated bill hence doesn't required any sign",
          styles: { fontStyle: 'italic' },
        },
      ],
    ],
    columnStyles: { 0: { cellWidth: 180 } },
    margin: { left: margin, right: margin },
  })

  y = doc.lastAutoTable.finalY + 40

  // Footer
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(employee.location || companyConfig.location, margin, y)

  doc.setFont('helvetica', 'bold')
  doc.text('Manager', pageWidth - margin, y, { align: 'right' })

  y += 6
  const today = new Date()
  const dateStr = `Date: ${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`
  doc.setFont('helvetica', 'normal')
  doc.text(dateStr, margin, y)
  doc.text('Accounts & HR', pageWidth - margin, y, { align: 'right' })

  // Save
  doc.save(`Payslip_${employee.empCode}_${month}_${year}.pdf`)
}
