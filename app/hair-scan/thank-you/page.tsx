import { ThankYouView } from "@/components/hair-scan/thank-you-view"

interface HairScanThankYouPageProps {
  searchParams: Promise<{ name?: string }>
}

export default async function HairScanThankYouPage({
  searchParams,
}: HairScanThankYouPageProps) {
  const { name = "" } = await searchParams

  return <ThankYouView name={name} />
}
