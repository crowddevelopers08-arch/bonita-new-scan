"use client"

import { Download } from "lucide-react"

interface DownloadLeadButtonProps {
  name: string
  phone: string
  location: string
  problem: string
  date: string
  imageData: string | null
}

const treatmentOptions = [
  { title: "PRP (Platelet-Rich Plasma Therapy)", description: "PRP therapy uses platelet-rich plasma derived from your own blood to support hair follicle activity. It helps stimulate weakened hair follicles, improve scalp health and support natural hair growth. The treatment aims to improve hair thickness, density and overall hair quality over multiple sessions." },
  { title: "GFC (Growth Factor Concentrate Therapy)", description: "GFC therapy uses concentrated growth factors derived from your own blood to support hair follicle health. It aims to nourish weakened follicles, promote healthier hair growth and improve hair thickness. It may also help improve hair density and support the hair growth cycle." },
  { title: "Exosome Therapy", description: "Exosome therapy uses cell-derived signalling particles that are being studied for their potential role in hair follicle regeneration and scalp health. It aims to support the hair growth environment and follicular activity. Its effectiveness for hair loss is still under clinical investigation." },
  { title: "Exo-GFC Therapy", description: "Exo-GFC therapy combines exosome-based treatment with Growth Factor Concentrate therapy. This combination aims to support hair follicle health, improve the scalp environment and promote healthier hair growth. The treatment is intended to address weakened follicles and support improvements in hair thickness and density." },
]

function drawAnalysisCircle(doc: any, centerX: number, centerY: number, radius: number, percentage: number, gold: string, bg: string) {
  doc.setFillColor(bg)
  doc.circle(centerX, centerY, radius, "F")
  doc.setDrawColor("#343944")
  doc.setLineWidth(1.2)
  doc.circle(centerX, centerY, radius, "S")

  doc.setDrawColor(gold)
  doc.setLineWidth(1.6)
  const startAngle = -Math.PI / 2
  const endAngle = startAngle + (Math.PI * 2 * percentage) / 100
  const segments = 40
  for (let i = 0; i < segments; i++) {
    const from = startAngle + ((endAngle - startAngle) * i) / segments
    const to = startAngle + ((endAngle - startAngle) * (i + 1)) / segments
    doc.line(
      centerX + Math.cos(from) * radius,
      centerY + Math.sin(from) * radius,
      centerX + Math.cos(to) * radius,
      centerY + Math.sin(to) * radius,
    )
  }
}

export function DownloadLeadButton({ name, phone, location, problem, date, imageData }: DownloadLeadButtonProps) {
  const handleDownload = async () => {
    const { jsPDF } = await import("jspdf")
    const W = 250
    const H = 188
    // Explicitly keep the custom sheet in landscape. Without this, jsPDF
    // normalises it to portrait (150 × 250 mm), leaving a large blank area
    // below the report when it is opened or printed.
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: [W, H] })
    const pad = 12

    const bg = "#080b12"
    const cardBg = "#0e1118"
    const gold = "#ddb95a"
    const goldDark = "#b89a3e"
    const white = "#f2f0eb"
    const muted = "#7a776f"
    const textLight = "#c8c3ba"
    const contentW = W - pad * 2
    const treatment = treatmentOptions[Math.floor(Math.random() * treatmentOptions.length)]
    const hairAnalysisScore = 40 + Math.floor(Math.random() * 16)

    doc.setFillColor(bg)
    doc.rect(0, 0, W, H, "F")

    doc.setFillColor(gold)
    doc.rect(0, 0, W, 1.2, "F")

    // ── HEADER ──
    doc.setFillColor(cardBg)
    doc.roundedRect(pad, 5, contentW, 14, 2, 2, "F")

    doc.setFillColor(gold)
    doc.circle(pad + 5, 12, 1.6, "F")

    doc.setTextColor(white)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(14)
    doc.text("Bonitaa HQ", pad + 10, 13.8)

    doc.setTextColor(gold)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.text("HAIR SCAN LEAD REPORT", pad + 44, 13.5)

    doc.setTextColor(textLight)
    doc.setFontSize(8)
    doc.text(date, W - pad - 3, 13.5, { align: "right" })

    // ── TWO COLUMNS ──
    const topY = 23
    const cardH = 92
    const gutter = 5
    const leftW = 100
    const rightW = contentW - leftW - gutter
    const rightX = pad + leftW + gutter

    // Left card
    doc.setFillColor(cardBg)
    doc.roundedRect(pad, topY, leftW, cardH, 3, 3, "F")
    doc.setDrawColor("#1a1e28")
    doc.setLineWidth(0.15)
    doc.roundedRect(pad, topY, leftW, cardH, 3, 3, "S")

    // Right card
    doc.setFillColor(cardBg)
    doc.roundedRect(rightX, topY, rightW, cardH, 3, 3, "F")
    doc.setDrawColor("#1a1e28")
    doc.setLineWidth(0.15)
    doc.roundedRect(rightX, topY, rightW, cardH, 3, 3, "S")

    // ── Badges ──
    const badgeY = topY + 3

    doc.setFillColor(gold)
    doc.roundedRect(pad + 4, badgeY, 25, 6, 1.5, 1.5, "F")
    doc.setTextColor(bg)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(5.5)
    doc.text("SCAN IMAGE", pad + 16.5, badgeY + 4, { align: "center" })

    doc.setFillColor(gold)
    doc.roundedRect(rightX + 4, badgeY, 31, 6, 1.5, 1.5, "F")
    doc.setTextColor(bg)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(5.5)
    doc.text("CLIENT DETAILS", rightX + 19.5, badgeY + 4, { align: "center" })

    // ── LEFT: Image ──
    const imgY = badgeY + 9
    const imgBoxW = leftW - 8
    const imgBoxH = cardH - (imgY - topY) - 4

    if (imageData) {
      try {
        const imgEl = await loadImage(imageData)
        const ratio = imgEl.width / imgEl.height
        let dw = imgBoxW
        let dh = imgBoxW / ratio
        if (dh > imgBoxH) {
          dh = imgBoxH
          dw = imgBoxH * ratio
        }
        const dx = pad + 4 + (imgBoxW - dw) / 2
        const dy = imgY + (imgBoxH - dh) / 2
        doc.addImage(imageData, "JPEG", dx, dy, dw, dh)
      } catch {
        doc.setTextColor(muted)
        doc.setFont("helvetica", "normal")
        doc.setFontSize(8)
        doc.text("No image", pad + leftW / 2, topY + cardH / 2, { align: "center" })
      }
    } else {
      doc.setTextColor(muted)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(8)
      doc.text("No image", pad + leftW / 2, topY + cardH / 2, { align: "center" })
    }

    // ── RIGHT: Fields ──
    const phoneDigits = phone.replace(/\D/g, "")
    const localPhone = phoneDigits.startsWith("91") && phoneDigits.length === 12 ? phoneDigits.slice(2) : phoneDigits
    const formattedPhone = `+91 ${localPhone}`
    const fields = [
      { label: "NAME", value: name },
      { label: "PHONE", value: formattedPhone },
      { label: "LOCATION", value: location || "—" },
      { label: "CONCERN", value: problem },
      { label: "DATE", value: date },
    ]

    const fY = badgeY + 9
    const fH = cardH - (fY - topY) - 4
    const rowH = fH / fields.length
    const fX = rightX + 6

    for (let i = 0; i < fields.length; i++) {
      const ry = fY + i * rowH

      if (i > 0) {
        doc.setDrawColor("#1a1e28")
        doc.setLineWidth(0.1)
        doc.line(rightX + 5, ry, rightX + rightW - 5, ry)
      }

      doc.setTextColor(muted)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(7)
      doc.text(fields[i].label, fX, ry + 5)

      doc.setTextColor(white)
      doc.setFont("helvetica", "bold")
      // Keep long names and concerns inside the details card instead of
      // allowing them to collide with its right edge.
      doc.setFontSize(14)
      const valueLines = doc.splitTextToSize(fields[i].value, rightW - 12)
      doc.text(valueLines.slice(0, 2), fX, ry + 13)
    }

    // ── RANDOM TREATMENT INFORMATION ──
    const treatmentY = topY + cardH + 3
    const treatmentH = 36
    doc.setFillColor(cardBg)
    doc.roundedRect(pad, treatmentY, contentW, treatmentH, 2, 2, "F")
    doc.setDrawColor("#1a1e28")
    doc.setLineWidth(0.15)
    doc.roundedRect(pad, treatmentY, contentW, treatmentH, 2, 2, "S")

    doc.setTextColor(gold)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(7)
    doc.text("RECOMMENDED TREATMENTS", pad + 5, treatmentY + 4.5)

    const analysisX = W - pad - 19
    const analysisY = treatmentY + 20
    doc.setTextColor(gold)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(7)
    doc.text("HAIR ANALYSIS", analysisX, treatmentY + 6, { align: "center" })
    drawAnalysisCircle(doc, analysisX, analysisY, 11, hairAnalysisScore, gold, cardBg)
    doc.setTextColor(white)
    doc.setFontSize(11)
    doc.text(`${hairAnalysisScore}%`, analysisX, analysisY + 1.5, { align: "center" })

    doc.setTextColor(white)
    doc.setFontSize(11)
    doc.text(treatment.title, pad + 5, treatmentY + 10.5)

    doc.setTextColor(textLight)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(9)
    const treatmentLines = doc.splitTextToSize(treatment.description, contentW - 54)
    doc.text(treatmentLines.slice(0, 3), pad + 5, treatmentY + 16)

    // ── FOOTER ──
    const footerY = H - 15
    doc.setFillColor(cardBg)
    doc.roundedRect(pad, footerY, contentW, 10, 2, 2, "F")
    doc.setDrawColor(gold)
    doc.setLineWidth(0.1)
    doc.roundedRect(pad, footerY, contentW, 10, 2, 2, "S")

    doc.setFillColor(gold)
    doc.roundedRect(pad + 3, footerY + 2, 30, 6, 1.5, 1.5, "F")
    doc.setTextColor(bg)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(8)
    doc.text("+91 9363707090", pad + 18, footerY + 6.2, { align: "center" })

    doc.setTextColor(textLight)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.text("Speak with a Bonitaa specialist", pad + 39, footerY + 6.2)

    doc.setTextColor(goldDark)
    doc.setFontSize(8)
    doc.text("Bonitaa HQ | Confidential", W - pad - 3, footerY + 6.2, { align: "right" })

    doc.save(`${name.replace(/\s+/g, "-").toLowerCase()}-hair-scan.pdf`)
  }

  return (
    <button
      onClick={handleDownload}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition hover:bg-primary hover:text-[#080b12]"
      title="Download lead details"
    >
      <Download className="h-4 w-4" />
    </button>
  )
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}
