import { TargetIcon } from "@/components/icons"

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white py-10">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 text-white">
            <TargetIcon className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-semibold text-zinc-700">CheckPoint</span>
        </div>
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} CheckPoint — Prototipo informativo
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          Las noticias mostradas son ficticias y con fines de demostración.
        </p>
      </div>
    </footer>
  )
}
