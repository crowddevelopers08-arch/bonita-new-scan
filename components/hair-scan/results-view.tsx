"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, CheckCircle2, Phone, PhoneCall } from "lucide-react"
import type { FormData } from "./form-modal"

interface ResultsViewProps {
  formData: FormData
  capturedImage: string | null
  onBack: () => void
}

const resultsData = {
  "hair-fall": {
    title: "Hair Fall Report",
    description: "Based on our AI analysis, we have identified specific issues affecting hair strength and shedding.",
    recommendations: ["PRP - Controls hair fall and strengthens roots", "GFC - Improves regrowth and thickness", "Mesotherapy - Nourishes scalp", "OLT - Supports root strength"],
  },
  "crown-thinning": {
    title: "Crown Thinning Report",
    description: "Hair density is reducing at the crown area, often an early sign of pattern baldness.",
    recommendations: ["PRP - Activates weak follicles", "GFC - Improves crown density", "Mesotherapy - Strengthens scalp", "Hair Transplant - For advanced stages"],
  },
  "frontal-hair-loss": {
    title: "Frontal Hair Loss Report",
    description: "Hairline recession or thinning in the front area is noticed. This can be linked to genetics, stress, or hormones.",
    recommendations: ["PRP - Slows hairline recession", "GFC - Improves hair thickness", "Mesotherapy - Nourishes follicles", "Hair Transplant - Rebuilds hairline"],
  },
  "dandruff-scalp-issues": {
    title: "Dandruff / Scalp Issues Report",
    description: "Flaky scalp, itching, or irritation is affecting your hair health and growth.",
    recommendations: ["Anti-Dandruff Therapy - Clears scalp", "OLT - Improves scalp health", "Mesotherapy - Nourishes roots", "Healthy scalp supports better hair growth"],
  },
  "low-hair-density": {
    title: "Low Hair Density Report",
    description: "Hair appears thin, flat, and lacks volume due to weak or inactive follicles.",
    recommendations: ["GFC - Boosts density", "PRP - Strengthens follicles", "Mesotherapy - Improves nourishment", "Hair Transplant - For advanced thinning"],
  },
}

export function ResultsView({ formData, onBack }: ResultsViewProps) {
  const problem = (formData.problem || "hair-fall") as keyof typeof resultsData
  const data = resultsData[problem]
  const [showOverlay, setShowOverlay] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowOverlay(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative min-h-[100svh] bg-[#080b12] px-4 py-5 text-[#f2f0eb] md:flex md:h-[100svh] md:items-center md:overflow-hidden md:py-5">
      <div className={`mx-auto w-full max-w-5xl transition-all duration-700 ${showOverlay ? "blur-md pointer-events-none select-none" : ""}`}>
        <button onClick={onBack} className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#8a8a8a] transition hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <header className="mb-4 text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-primary/10 shadow-[0_0_30px_rgba(221,185,90,0.2)]">
            <CheckCircle2 className="h-6 w-6 text-primary" />
          </div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">AI Scan Complete</p>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{data.title}</h1>
          {formData.name && <p className="mt-1 text-sm text-[#9a9a9a]">Personalized for <span className="font-semibold text-primary">{formData.name}</span></p>}
        </header>

        <div className="grid gap-4 md:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-[#0e1118] to-[#0a0d15] p-5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Your analysis</p>
            <p className="leading-7 text-[#a0a0a0]">{data.description}</p>
          </section>

          <section className="rounded-2xl border border-primary/20 bg-[#0e1118] p-5">
            <h2 className="mb-3 text-lg font-bold">Recommended next steps</h2>
            <ul className="space-y-2.5">
              {data.recommendations.map((recommendation) => (
                <li key={recommendation} className="flex gap-3 text-sm leading-6 text-[#a0a0a0]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_rgba(221,185,90,0.8)]" />
                  {recommendation}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-2xl border border-primary/45 bg-gradient-to-br from-primary/20 to-primary/5 p-5 text-center shadow-[0_0_30px_rgba(221,185,90,0.12)] md:flex md:items-center md:justify-between md:gap-8 md:px-7 md:py-4 md:text-left">
          <div>
            <p className="text-lg font-bold">Want clarity on your report?</p>
            <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-[#b7b1a4] md:mx-0">Speak directly with a Bonitaa hair specialist for the right treatment guidance.</p>
          </div>
          <a href="tel:9363707090" className="mt-4 inline-flex shrink-0 items-center gap-3 rounded-xl bg-primary px-7 py-3 text-base font-extrabold text-[#080b12] shadow-[0_0_28px_rgba(221,185,90,0.42)] transition hover:bg-yellow-300 md:mt-0">
            <Phone className="h-5 w-5" />
            Call 9363707090
          </a>
        </section>
      </div>

      {showOverlay && (
        <div className="animate-in fade-in zoom-in-95 fixed inset-0 z-50 flex items-center justify-center px-4 duration-500">
          <div className="absolute inset-0 bg-[#080b12]/60" />
          <div className="relative w-full max-w-md rounded-3xl border border-primary/30 bg-[#0e1118]/95 p-8 text-center shadow-[0_0_80px_rgba(221,185,90,0.15)] backdrop-blur-xl md:p-10">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/40 bg-primary/10 shadow-[0_0_40px_rgba(221,185,90,0.25)]">
              <PhoneCall className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#f2f0eb] md:text-3xl">
              Your Report is Ready!
            </h2>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#9a9a9a]">
              To unlock your full personalized report, speak with our Bonitaa hair specialist. Our team will guide you with the right treatment plan.
            </p>
            <a
              href="tel:9363707090"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-extrabold text-[#080b12] shadow-[0_0_30px_rgba(221,185,90,0.45)] transition hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(221,185,90,0.6)]"
            >
              <Phone className="h-5 w-5" />
              Call +91 9363707090
            </a>
            <p className="mt-4 text-xs text-[#6a6a6a]">
              Or our team will reach out to you shortly
            </p>
            <button
              onClick={onBack}
              className="mt-5 text-sm font-semibold text-[#8a8a8a]  hover:text-primary"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
