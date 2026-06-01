import NewsCard from "./news-card"
import type { Noticia } from "@/lib/api"

export default function NewsGrid({ noticias }: { noticias: Noticia[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {noticias.map((n) => (
        <NewsCard key={n.id} noticia={n} />
      ))}
    </div>
  )
}
