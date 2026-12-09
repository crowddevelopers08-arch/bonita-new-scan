"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { HeroSection } from "@/components/hair-scan/hero-section"
import { InfoSection } from "@/components/hair-scan/info-section"
import type { FormData } from "@/components/hair-scan/form-modal"
import { CameraModal } from "@/components/hair-scan/camera-modal"
import { ScanLoader } from "@/components/hair-scan/scan-loader"

const ResultsView = dynamic(
  () => import("@/components/hair-scan/results-view").then((m) => m.ResultsView),
  { ssr: false }
)

type AppState = "landing" | "camera" | "scanning" | "results"

export default function HairScanPage() {
  const [appState, setAppState] = useState<AppState>("landing")
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    problem: "",
  })
  const [capturedImage, setCapturedImage] = useState<string | null>(null)

  const handleStartScanFromHero = (data: FormData) => {
    setFormData(data)
    setAppState("camera")
  }

  const handleStartScan = () => {
    setAppState("camera")
  }

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData)
    setAppState("scanning")
  }

  const handleScanComplete = async () => {
    try {
      await fetch("/api/hair-scan-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          imageData: capturedImage ?? "",
          pageUrl: window.location.href,
        }),
      })
    } catch (error) {
      console.error("Failed to save Hair Scan lead:", error)
    }
    setAppState("results")
  }

  const handleBackToHome = () => {
    setAppState("landing")
    setFormData({ name: "", phone: "", problem: "" })
    setCapturedImage(null)
  }

  if (appState === "results") {
    return <ResultsView formData={formData} capturedImage={capturedImage} onBack={handleBackToHome} />
  }

  return (
    <main className="min-h-screen bg-background">
      <div
        className="[&>section]:min-h-[100svh]"
      >
        <HeroSection onStartScan={handleStartScanFromHero} />
      </div>
      <InfoSection onStartScan={handleStartScan} />

      <CameraModal
        open={appState === "camera"}
        onOpenChange={(open) => !open && setAppState("landing")}
        onCapture={handleCapture}
      />

      <ScanLoader
        open={appState === "scanning"}
        onOpenChange={() => {}}
        capturedImage={capturedImage}
        onComplete={handleScanComplete}
      />
    </main>
  )
}
