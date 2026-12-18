"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { ThankYouView } from "@/components/hair-scan/thank-you-view"

export default function HairScanThankYouPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  return (
    <ThankYouView
      name={searchParams.get("name") ?? ""}
      onBack={() => router.push("/hair-scan")}
    />
  )
}
