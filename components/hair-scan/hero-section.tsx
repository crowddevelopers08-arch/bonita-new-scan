"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Scan, Sparkles } from "lucide-react"
import type { FormData } from "./form-modal"

interface HeroSectionProps {
  onStartScan: (data: FormData) => void
}

const concerns = [
  { value: "hair-fall", label: "Hair Fall" },
  { value: "crown-thinning", label: "Crown Thinning" },
  { value: "frontal-hair-loss", label: "Frontal Hair Loss" },
  { value: "dandruff-scalp-issues", label: "Dandruff / Scalp Issues" },
  { value: "low-hair-density", label: "Low Hair Density" },
] as const

export function HeroSection({ onStartScan }: HeroSectionProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    location: "",
    clinicVisit: "",
    problem: "",
  })
  const [locationSelect, setLocationSelect] = useState("")
  const [error, setError] = useState("")

  const update = (updates: Partial<FormData>) => {
    setError("")
    setFormData((current) => ({ ...current, ...updates }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim() || !formData.location?.trim() || !formData.problem || formData.clinicVisit !== "yes") {
      setError("Please complete all fields to start your hair scan.")
      return
    }
    onStartScan(formData)
  }

  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-background px-4 py-8 md:py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(221,185,90,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(221,185,90,0.06)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(221,185,90,0.12),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(221,185,90,0.08),transparent_30%)]" />
        <div className="absolute left-1/2 top-[42%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="animate-float absolute left-[16%] top-1/4 h-28 w-28 rounded-full bg-primary/14" />
        <div className="animate-float-delayed absolute bottom-[12%] right-[12%] h-36 w-36 rounded-full bg-primary/14" />
      </div>

      <style>{`
        .corner-beam { fill: none; stroke-linecap: round; stroke-width: 0.38; filter: drop-shadow(0 0 5px rgba(255,233,137,.95)); }
        .corner-boom { fill: rgba(221,185,90,.95); filter: drop-shadow(0 0 8px rgba(221,185,90,1)); transform-box: fill-box; transform-origin: center; }
        .boom-one { animation: corner-boom 8s 1.75s infinite; }
        .boom-two { animation: corner-boom 8s 3.75s infinite; }
        .boom-three { animation: corner-boom 8s 5.75s infinite; }
        .boom-four { animation: corner-boom 8s 7.75s infinite; }
        @keyframes corner-boom { 0%, 18%, 100% { opacity: 0; transform: scale(.2); } 20% { opacity: 1; transform: scale(2.8); } 24% { opacity: 0; transform: scale(4.5); } }
        @media (prefers-reduced-motion: reduce) { .corner-beam, .corner-boom { animation: none; } }
      `}</style>
      <svg className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-70" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hair-scan-gold-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ddb95a" stopOpacity="0" />
            <stop offset="0.46" stopColor="#ffe989" stopOpacity="1" />
            <stop offset="1" stopColor="#ddb95a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="corner-beam" d="M 0 100 L 0 0 L 100 0 L 100 100 L 0 100" pathLength="400" stroke="#ffe989" strokeDasharray="40 360" strokeDashoffset="400">
          <animate attributeName="stroke-dashoffset" from="400" to="0" dur="28s" repeatCount="indefinite" />
        </path>
        <g fill="none" stroke="#ffe989" strokeWidth="0.35">
          <circle cx="3" cy="97" r="0"><animate attributeName="r" values="0;2;7;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="0s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0.9;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="0s" repeatCount="indefinite" /></circle>
          <circle cx="3" cy="3" r="0"><animate attributeName="r" values="0;2;7;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="7s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0.9;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="7s" repeatCount="indefinite" /></circle>
          <circle cx="97" cy="3" r="0"><animate attributeName="r" values="0;2;7;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="14s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0.9;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="14s" repeatCount="indefinite" /></circle>
          <circle cx="97" cy="97" r="0"><animate attributeName="r" values="0;2;7;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="21s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0.9;0;0" keyTimes="0;0.02;0.08;0.16;1" dur="28s" begin="21s" repeatCount="indefinite" /></circle>
        </g>
      </svg>

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="relative mb-5">
            <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-xl" />
            <div className="relative rounded-2xl border border-primary/20 bg-[#080b12]/80 px-6 py-3 backdrop-blur-sm shadow-[0_0_30px_rgba(221,185,90,0.12)]">
              <img src="/logo-1.png" alt="Bonitaa HQ" className="h-16 w-auto object-contain md:h-20" />
            </div>
          </div>
          <div className="mb-4 flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Hair Analysis</span>
          </div>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            Bonitaa HQ – The Clinic That{" "}
            <span className="bg-gradient-to-r from-primary to-yellow-200 bg-clip-text text-transparent">
              Understands Indian Hair Problems
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Get a personalized hair assessment from Bonitaa&apos;s specialists. Complete the form and begin your AI scan in minutes.
          </p>
          <a
            href="tel:9363707090"
            className="mt-6 inline-flex items-center gap-3 rounded-xl border border-primary/40 bg-primary/10 px-5 py-3 text-base font-semibold text-primary transition hover:bg-primary/20"
          >
            <Phone className="h-5 w-5" />
            Need help? Call 9363707090
          </a>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-[#080b12]/90 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45),0_0_40px_rgba(221,185,90,0.1)] backdrop-blur-xl md:p-6">
          <div className="mb-5 text-center">
            <h2 className="text-xl font-bold text-foreground">Start Your Hair Analysis</h2>
            <p className="mt-1 text-sm text-muted-foreground">Share your details, then scan your hair to view your report.</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="hair-scan-name">Name</Label>
                <Input id="hair-scan-name" placeholder="Your name" value={formData.name} onChange={(e) => update({ name: e.target.value })} className="border-primary/40 focus-visible:border-primary focus-visible:ring-primary/30" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="hair-scan-phone">Phone Number</Label>
                <Input id="hair-scan-phone" type="tel" placeholder="Your phone number" value={formData.phone} onChange={(e) => update({ phone: e.target.value })} className="border-primary/40 focus-visible:border-primary focus-visible:ring-primary/30" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Hair Concern</Label>
              <Select value={formData.problem} onValueChange={(value: FormData["problem"]) => update({ problem: value })}>
                <SelectTrigger className="w-full border-primary/40 focus-visible:border-primary focus-visible:ring-primary/30"><SelectValue placeholder="Choose your hair concern" /></SelectTrigger>
                <SelectContent>
                  {concerns.map((concern) => <SelectItem key={concern.value} value={concern.value}>{concern.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="hair-scan-location">Location</Label>
              <select
                id="hair-scan-location"
                value={locationSelect}
                onChange={(e) => {
                  const value = e.target.value
                  setLocationSelect(value)
                  update({ location: value === "other" ? "" : value })
                }}
                className="h-10 w-full rounded-md border border-primary/40 bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="">Select your location</option>
                <option value="Trichy">Trichy</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Madurai">Madurai</option>
                <option value="Chennai">Chennai</option>
                <option value="other">Other location</option>
              </select>
              {locationSelect === "other" && <Input placeholder="Enter your location" value={formData.location} onChange={(e) => update({ location: e.target.value })} className="border-primary/40 focus-visible:border-primary focus-visible:ring-primary/30" />}
            </div>
            <div className="flex flex-col gap-2">
              <Label>Are you willing to visit Bonitaa Hair & Skin Clinic?</Label>
              <div className="grid grid-cols-2 gap-3">
                {(["yes", "no"] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => update({ clinicVisit: choice })}
                    className={`rounded-lg border-2 px-3 py-2 text-sm font-bold transition ${
                      formData.clinicVisit === choice
                        ? choice === "yes" ? "border-primary bg-primary/15 text-primary" : "border-red-500 bg-red-500/10 text-red-400"
                        : "border-primary/20 bg-primary/5 text-muted-foreground"
                    }`}
                  >
                    {choice === "yes" ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <Button type="submit" size="lg" className="mt-1 w-full gap-3 bg-primary py-6 text-base font-bold text-primary-foreground hover:bg-primary/90">
              <Scan className="h-5 w-5" />
              Start Scan
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
