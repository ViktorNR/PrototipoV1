import Link from "next/link"
import { TargetIcon } from "@/components/icons"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <TargetIcon className="h-4.5 w-4.5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">CheckPoint</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/"
            className="rounded-md px-3 py-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            Inicio
          </Link>
          <span className="mx-1 h-4 w-px bg-zinc-200" />
          <span className="rounded-md px-3 py-1.5 text-zinc-400">
            Política
          </span>
        </nav>
      </div>
    </header>
  )
}
