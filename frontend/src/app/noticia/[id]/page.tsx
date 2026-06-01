import { fetchNoticia } from "@/lib/api"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import RatingSection from "@/components/rating-section"
import VerificacionBox from "@/components/verificacion-box"

const pesoVeracidad: Record<string, number> = {
  verdadero: 100,
  impreciso: 50,
  falso: 0,
}

function calcularPorcentajeVeracidad(verificaciones: { estado: string }[]) {
  if (verificaciones.length === 0) return null
  const suma = verificaciones.reduce((acc, v) => acc + (pesoVeracidad[v.estado] ?? 0), 0)
  return Math.round(suma / verificaciones.length)
}

function VeracidadBadge({ porcentaje }: { porcentaje: number }) {
  const color =
    porcentaje >= 80 ? "bg-green-50 text-green-700 border-green-200" :
    porcentaje >= 50 ? "bg-amber-50 text-amber-700 border-amber-200" :
                       "bg-red-50 text-red-700 border-red-200"

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${color}`}>
      <span className={`h-2 w-2 rounded-full ${porcentaje >= 80 ? "bg-green-500" : porcentaje >= 50 ? "bg-amber-500" : "bg-red-500"}`} />
      {porcentaje}% veracidad
    </span>
  )
}

export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const noticiaId = Number(id)

  let noticia
  try {
    noticia = await fetchNoticia(noticiaId)
  } catch {
    notFound()
  }

  const veracidad = calcularPorcentajeVeracidad(noticia.verificaciones)

  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Badge variant="secondary" className="rounded-md px-2.5 py-0.5 text-xs font-medium">
            {noticia.categoria}
          </Badge>
          <span className="text-xs text-zinc-400">{noticia.fuente}</span>
          {veracidad !== null && <VeracidadBadge porcentaje={veracidad} />}
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900">
          {noticia.titulo}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-zinc-500">{noticia.bajada}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            Por {noticia.autor}
          </span>
          <span>{noticia.fecha}</span>
        </div>
      </div>

      <div className="mb-10 overflow-hidden rounded-xl bg-zinc-100 shadow-xs">
        <img
          src={noticia.imagen}
          alt={noticia.titulo}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="max-w-none">
        {noticia.cuerpo.split("\n").map((parrafo, i) => (
          <p key={i} className="mb-5 leading-relaxed text-zinc-700 text-[15px]">
            {parrafo}
          </p>
        ))}
      </div>

      {noticia.verificaciones.length > 0 && (
        <section className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <h2 className="text-lg font-semibold text-zinc-900">Verificación de datos</h2>
            {veracidad !== null && <VeracidadBadge porcentaje={veracidad} />}
          </div>
          <div className="space-y-4">
            {noticia.verificaciones.map((v, i) => (
              <VerificacionBox key={i} v={v} />
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-400">
            Estas verificaciones son referenciales y se basan en fuentes abiertas disponibles al momento de la publicación.
          </p>
        </section>
      )}

      <Separator className="my-10" />

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">Valorar esta noticia</h2>
        <RatingSection noticiaId={noticia.id} promedio={noticia.rating_promedio} totalVotos={noticia.total_votos} />
      </section>
    </article>
  )
}
