import { prisma } from "@/lib/prisma"
import { DownloadLeadButton } from "@/components/hair-scan/download-lead-wrapper"
import { ViewImageButton } from "@/components/hair-scan/view-image-button"

export const dynamic = "force-dynamic"
export const revalidate = 0

const concernLabels: Record<string, string> = {
  "hair-fall": "Hair Fall",
  "crown-thinning": "Crown Thinning",
  "frontal-hair-loss": "Frontal Hair Loss",
  "dandruff-scalp-issues": "Dandruff / Scalp Issues",
  "low-hair-density": "Low Hair Density",
}

export default async function HairScanDashboardPage() {
  let leads: Awaited<ReturnType<typeof prisma.hairScanLead.findMany>> = []
  let error = ""

  try {
    leads = await prisma.hairScanLead.findMany({ orderBy: { createdAt: "desc" }, take: 200 })
  } catch (databaseError) {
    console.error("Failed to load Hair Scan leads:", databaseError)
    error = "The Hair Scan lead table is not available yet. Run the database migration, then refresh this page."
  }

  const today = new Date()
  const todayCount = leads.filter((lead) => lead.createdAt.toDateString() === today.toDateString()).length
  const withImageCount = leads.filter((lead) => Boolean(lead.imageData)).length

  return (
    <main className="min-h-screen bg-[#080b12] text-[#f2f0eb] md:flex">
      <aside className="border-b border-primary/20 bg-[#0c0f16] p-5 md:sticky md:top-0 md:flex md:h-screen md:w-72 md:shrink-0 md:flex-col md:border-b-0 md:border-r md:p-6">
        <a href="/hair-scan" className="flex items-center gap-3">
          <div className="rounded-xl border border-primary/25 bg-[#080b12] p-2 shadow-[0_0_22px_rgba(221,185,90,0.1)]">
            <img src="/logo-1.png" alt="Bonitaa HQ" className="h-10 w-auto object-contain" />
          </div>
          <div>
            <p className="text-sm font-bold">Bonitaa HQ</p>
            <p className="text-xs text-primary">Hair Scan Portal</p>
          </div>
        </a>

        <nav className="mt-8 flex gap-2 md:flex-col">
          <a href="/hair-scan/dashboard" className="flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-[#080b12]">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#080b12]/15 text-xs">▦</span>
            Dashboard
          </a>
          <a href="/hair-scan" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#a9a59d] transition hover:bg-primary/10 hover:text-primary">
            <span className="text-base">⌁</span>
            Open Hair Scan
          </a>
        </nav>

        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-auto md:grid-cols-1">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-2xl font-extrabold text-primary">{leads.length}</p>
            <p className="mt-1 text-xs text-[#a9a59d]">Total submissions</p>
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="text-2xl font-extrabold text-primary">{todayCount}</p>
            <p className="mt-1 text-xs text-[#a9a59d]">Submitted today</p>
          </div>
        </div>
      </aside>

      <section className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Live submissions</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Hair Scan Dashboard</h1>
            <p className="mt-2 text-sm text-[#a9a59d]">Review every completed AI hair analysis and its submitted scan image.</p>
          </div>
          <div className="rounded-2xl border border-primary/25 bg-[#0e1118] px-5 py-3">
            <p className="text-lg font-extrabold text-primary">{withImageCount}</p>
            <p className="text-xs text-[#a9a59d]">scan images received</p>
          </div>
        </header>

        {error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-300">{error}</div>
        ) : leads.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-primary/30 bg-[#0e1118] px-6 py-20 text-center">
            <p className="text-lg font-bold">No Hair Scan submissions yet</p>
            <p className="mt-2 text-sm text-[#a9a59d]">Completed scans will automatically appear here with the submitted image.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {leads.map((lead) => (
              <article key={lead.id} className="overflow-hidden rounded-2xl border border-primary/20 bg-[#0e1118] shadow-[0_8px_30px_rgba(0,0,0,0.22)]">
                <div className="relative aspect-[4/3] bg-[#161a22]">
                  {lead.imageData ? (
                    <img src={lead.imageData} alt="Submitted hair scan" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-[#777]">
                      <span className="text-3xl">⌁</span>
                      <span className="text-xs">No scan image received</span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full border border-primary/30 bg-[#080b12]/85 px-3 py-1 text-xs font-bold text-primary backdrop-blur">
                    {concernLabels[lead.problem] ?? lead.problem}
                  </span>
                  {lead.imageData && (
                    <div className="absolute bottom-3 right-3">
                      <ViewImageButton imageData={lead.imageData} />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold">{lead.name}</h2>
                      <p className="mt-1 text-sm text-[#b5b0a6]">{lead.phone}</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300">Visit: Yes</span>
                  </div>
                  <div className="mt-4 grid grid-cols-[1fr_1fr_auto] items-center gap-3 border-t border-primary/10 pt-4 text-xs">
                    <div>
                      <p className="text-[#777]">Location</p>
                      <p className="mt-1 font-semibold text-[#d3cec4]">{lead.location || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[#777]">Submitted</p>
                      <p className="mt-1 font-semibold text-[#d3cec4]">{lead.createdAt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</p>
                    </div>
                    <DownloadLeadButton
                      name={lead.name}
                      phone={lead.phone}
                      location={lead.location ?? ""}
                      problem={concernLabels[lead.problem] ?? lead.problem}
                      date={lead.createdAt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                      imageData={lead.imageData}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
