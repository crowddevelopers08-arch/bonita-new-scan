"use client"

interface ViewImageButtonProps {
  imageData: string
}

export function ViewImageButton({ imageData }: ViewImageButtonProps) {
  const handleView = () => {
    const win = window.open("", "_blank")
    if (!win) return
    win.document.write(`<!DOCTYPE html><html><head><title>Hair Scan Image</title><style>body{margin:0;background:#080b12;display:flex;align-items:center;justify-content:center;min-height:100vh}img{max-width:100%;max-height:100vh;object-fit:contain}</style></head><body><img src="${imageData}" alt="Hair Scan" /></body></html>`)
    win.document.close()
  }

  return (
    <button
      onClick={handleView}
      className="rounded-lg bg-[#080b12]/85 px-3 py-2 text-xs font-bold text-[#f2f0eb] backdrop-blur transition hover:bg-primary hover:text-[#080b12]"
    >
      View full image
    </button>
  )
}
