"use client"

import { CheckCircle2, Home, Phone } from "lucide-react"
import { useRouter } from "next/navigation"

interface ThankYouViewProps {
  name: string
}

export function ThankYouView({ name }: ThankYouViewProps) {
  const router = useRouter()

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#080b12] px-4 py-8 text-[#f2f0eb]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(221,185,90,0.16),transparent_42%)]" />
      <section className="relative w-full max-w-lg rounded-3xl border border-primary/30 bg-[#0e1118]/95 p-8 text-center shadow-[0_0_80px_rgba(221,185,90,0.15)] backdrop-blur-xl md:p-11">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/50 bg-primary/10 shadow-[0_0_40px_rgba(221,185,90,0.3)]">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Scan completed</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
          Thank You{name ? `, ${name}` : ""}!
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#a9a9a9] md:text-base">
          Your hair scan has been received. Our Bonitaa hair specialist will review it and contact you shortly with the right treatment guidance.
        </p>

        <a
          href="tel:9363707090"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-base font-extrabold text-[#080b12] shadow-[0_0_30px_rgba(221,185,90,0.45)] transition hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(221,185,90,0.6)]"
        >
          <Phone className="h-5 w-5" />
          Call +91 9363707090
        </a>

        <button
          type="button"
          onClick={() => router.push("/hair-scan")}
          className="mx-auto mt-6 flex items-center gap-2 text-sm font-semibold text-[#999] transition hover:text-primary"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </button>
      </section>
    </main>
  )
}
