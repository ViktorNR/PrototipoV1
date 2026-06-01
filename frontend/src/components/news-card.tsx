import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Noticia } from "@/lib/api"

export default function NewsCard({ noticia }: { noticia: Noticia }) {
  return (
    <Link href={`/noticia/${noticia.id}`}>
      <Card className="group h-full overflow-hidden border-zinc-200/70 bg-white shadow-sm transition-all hover:shadow-md hover:border-zinc-300">
        <div className="aspect-[2/1] overflow-hidden bg-zinc-100">
          <img
            src={noticia.imagen}
            alt={noticia.titulo}
            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <CardContent className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="secondary" className="rounded-md px-2 py-0.5 text-[11px] font-medium">
              {noticia.categoria}
            </Badge>
            <span className="text-[11px] text-zinc-400">{noticia.fuente}</span>
          </div>
          <h2 className="font-semibold leading-snug transition-colors group-hover:text-blue-600 line-clamp-2">
            {noticia.titulo}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-zinc-500 line-clamp-2">{noticia.bajada}</p>
          <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-400">
            <span>{noticia.fecha}</span>
            <span className="flex items-center gap-1">
              <StarIcon />
              {noticia.total_votos > 0
                ? `${noticia.rating_promedio} (${noticia.total_votos})`
                : "Sin votos"}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function StarIcon() {
  return (
    <svg className="h-3.5 w-3.5 fill-yellow-400" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}
