import { ThankYouView } from "@/components/hair-scan/thank-you-view"
import Script from "next/script"

interface HairScanThankYouPageProps {
  searchParams: Promise<{ name?: string }>
}

export default async function HairScanThankYouPage({
  searchParams,
}: HairScanThankYouPageProps) {
  const { name = "" } = await searchParams

  return (
    <>
      <Script id="meta-pixel-submit-application" strategy="afterInteractive">
        {`
          fbq('track', 'SubmitApplication');
        `}
      </Script>
      <ThankYouView name={name} />
    </>
  )
}
