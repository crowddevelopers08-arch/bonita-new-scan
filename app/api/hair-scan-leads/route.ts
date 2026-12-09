import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const runtime = "nodejs"

function getPageUrl(req: NextRequest, pageUrl: unknown) {
  if (typeof pageUrl === "string" && pageUrl.trim()) return pageUrl.trim()

  const protocol = req.headers.get("x-forwarded-proto") ?? "https"
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  return host ? `${protocol}://${host}/hair-scan` : "/hair-scan"
}

export async function POST(req: NextRequest) {
  try {
    const { name, phone, location, problem, clinicVisit, imageData, pageUrl } = await req.json()

    if (!name?.trim() || !phone?.trim() || !location?.trim() || !problem?.trim() || clinicVisit !== "yes") {
      return NextResponse.json({ error: "Missing required Hair Scan lead fields." }, { status: 400 })
    }

    const lead = await prisma.hairScanLead.create({
      data: {
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
        problem: problem.trim(),
        clinicVisit,
        imageData: typeof imageData === "string" ? imageData : "",
        pageUrl: getPageUrl(req, pageUrl),
      },
    })

    return NextResponse.json({ success: true, id: lead.id })
  } catch (error) {
    console.error("Failed to save Hair Scan lead:", error)
    return NextResponse.json({ error: "Unable to save Hair Scan lead." }, { status: 500 })
  }
}
