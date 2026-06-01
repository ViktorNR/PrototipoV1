const API_URL = "http://localhost:8000/api"

export interface FuenteVerificacion {
  nombre: string
  url: string
}

export interface Verificacion {
  texto: string
  estado: "verdadero" | "impreciso" | "falso"
  explicacion: string
  fuentes: FuenteVerificacion[]
}

export interface Noticia {
  id: number
  titulo: string
  bajada: string
  cuerpo: string
  autor: string
  fuente: string
  fecha: string
  imagen: string
  categoria: string
  rating_promedio: number
  total_votos: number
  verificaciones: Verificacion[]
}

export interface RatingResponse {
  promedio: number
  total_votos: number
}

export async function fetchNoticias(): Promise<Noticia[]> {
  const res = await fetch(`${API_URL}/noticias`)
  if (!res.ok) throw new Error("Error al cargar noticias")
  return res.json()
}

export async function fetchNoticia(id: number): Promise<Noticia> {
  const res = await fetch(`${API_URL}/noticias/${id}`)
  if (!res.ok) throw new Error("Noticia no encontrada")
  return res.json()
}

export async function enviarRating(id: number, puntaje: number, comentario?: string): Promise<RatingResponse> {
  const res = await fetch(`${API_URL}/noticias/${id}/rating`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ puntaje, comentario }),
  })
  if (!res.ok) throw new Error("Error al enviar rating")
  return res.json()
}
