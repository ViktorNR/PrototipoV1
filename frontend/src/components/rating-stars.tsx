"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface RatingStarsProps {
  noticiaId: number
  promedio: number
  totalVotos: number
  onRatingUpdate: (promedio: number, totalVotos: number) => void
}

function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      className={cn("h-8 w-8 transition-all duration-150", className)}
      viewBox="0 0 20 20"
    >
      <path
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        className={cn(
          "transition-all",
          filled ? "fill-yellow-400 stroke-yellow-400" : "fill-zinc-200 stroke-zinc-300",
        )}
      />
    </svg>
  )
}

export default function RatingStars({ noticiaId, promedio, totalVotos, onRatingUpdate }: RatingStarsProps) {
  const [hovered, setHovered] = useState(0)
  const [selected, setSelected] = useState(0)
  const [comentario, setComentario] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState<{ type: "ok" | "error"; text: string } | null>(null)

  const puntajeValido = selected >= 1 && selected <= 5

  async function handleSubmit() {
    if (!puntajeValido || enviando) return
    setEnviando(true)
    setMensaje(null)
    try {
      const res = await fetch(`http://localhost:8000/api/noticias/${noticiaId}/rating`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ puntaje: selected, comentario: comentario || null }),
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      onRatingUpdate(data.promedio, data.total_votos)
      setMensaje({ type: "ok", text: "¡Gracias por tu valoración!" })
      setSelected(0)
      setComentario("")
    } catch {
      setMensaje({ type: "error", text: "Error al enviar tu valoración. Intenta de nuevo." })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <p className="mb-3 text-sm font-medium text-zinc-700">¿Cómo calificarías esta noticia?</p>

      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((estrella) => (
          <button
            key={estrella}
            type="button"
            className="rounded-md p-0.5 transition-transform hover:scale-110 active:scale-95"
            onMouseEnter={() => setHovered(estrella)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => setSelected(estrella === selected ? 0 : estrella)}
            aria-label={`${estrella} de 5 estrellas`}
          >
            <StarIcon filled={estrella <= (hovered || selected)} />
          </button>
        ))}
        <span className="ml-2 text-sm text-zinc-400">
          {selected > 0 ? `${selected} de 5` : "Selecciona"}
        </span>
      </div>

      <div className="mt-4">
        <textarea
          placeholder="Deja un comentario opcional..."
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          disabled={enviando}
          rows={2}
          className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-100 disabled:opacity-50"
        />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!puntajeValido || enviando}
          className="cursor-pointer"
        >
          {enviando ? "Enviando..." : "Enviar valoración"}
        </Button>

        <span className="text-sm text-zinc-400">
          {totalVotos > 0
            ? `${promedio} promedio · ${totalVotos} voto${totalVotos !== 1 ? "s" : ""}`
            : "Sin votos aún"}
        </span>
      </div>

      {mensaje && (
        <p
          className={cn(
            "mt-3 text-sm",
            mensaje.type === "ok" ? "text-emerald-600" : "text-red-500",
          )}
        >
          {mensaje.text}
        </p>
      )}
    </div>
  )
}
