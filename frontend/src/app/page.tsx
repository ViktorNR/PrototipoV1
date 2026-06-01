import { fetchNoticias } from "@/lib/api"
import NewsGrid from "@/components/news-grid"

export default async function Home() {
  let noticias
  try {
    noticias = await fetchNoticias()
  } catch {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
          <span className="text-2xl">⚠️</span>
        </div>
        <h1 className="text-xl font-bold text-zinc-800">No se pudieron cargar las noticias</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-500">
          Asegúrate de que el servidor backend esté corriendo en{" "}
          <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-xs font-mono">http://localhost:8000</code>
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 rounded-full bg-blue-600" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Noticias de Política</h1>
            <p className="mt-0.5 text-sm text-zinc-500">
              Las últimas novedades del acontecer político nacional
            </p>
          </div>
        </div>
      </div>
      <NewsGrid noticias={noticias} />
    </div>
  )
}
