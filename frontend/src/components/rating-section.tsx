"use client"

import { useState } from "react"
import RatingStars from "@/components/rating-stars"

interface RatingSectionProps {
  noticiaId: number
  promedio: number
  totalVotos: number
}

export default function RatingSection({ noticiaId, promedio, totalVotos }: RatingSectionProps) {
  const [prom, setProm] = useState(promedio)
  const [votos, setVotos] = useState(totalVotos)

  return (
    <RatingStars
      noticiaId={noticiaId}
      promedio={prom}
      totalVotos={votos}
      onRatingUpdate={(p, t) => {
        setProm(p)
        setVotos(t)
      }}
    />
  )
}
