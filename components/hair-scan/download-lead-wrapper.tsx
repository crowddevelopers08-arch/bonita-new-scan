"use client"

import dynamic from "next/dynamic"

const DownloadLeadButton = dynamic(
  () => import("./download-lead-button").then((m) => m.DownloadLeadButton),
  { ssr: false }
)

export { DownloadLeadButton }
