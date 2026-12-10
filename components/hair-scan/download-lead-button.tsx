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

export function DownloadLeadButton({ name, phone, location, problem, date, imageData }: DownloadLeadButtonProps) {
  const handleDownload = async () => {
    const { jsPDF } = await import("jspdf")
    const W = 250
    const H = 150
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
    const cardH = H - topY - 20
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

    // ── FOOTER ──
    const footerY = topY + cardH + 3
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
