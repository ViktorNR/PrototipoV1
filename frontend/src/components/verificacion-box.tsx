import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Verificacion } from "@/lib/api"

const config = {
  verdadero: {
    label: "Verdadero",
    bg: "border-l-green-400 bg-green-50/60",
    badge: "bg-green-500 text-white",
    icon: "✓",
  },
  impreciso: {
    label: "Impreciso",
    bg: "border-l-amber-400 bg-amber-50/60",
    badge: "bg-amber-500 text-white",
    icon: "~",
  },
  falso: {
    label: "Falso",
    bg: "border-l-red-400 bg-red-50/60",
    badge: "bg-red-500 text-white",
    icon: "✗",
  },
}

export default function VerificacionBox({ v }: { v: Verificacion }) {
  const c = config[v.estado]

  return (
    <Card className={`border-l-4 shadow-xs ${c.bg}`}>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.badge}`}>
            {c.icon} {c.label}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-zinc-800">
          <span className="font-medium">Afirmación:</span> &ldquo;{v.texto}&rdquo;
        </p>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          <span className="font-medium">Análisis:</span> {v.explicacion}
        </p>

        {v.fuentes.length > 0 && (
          <>
            <Separator className="my-3" />
            <div>
              <span className="text-xs font-medium text-zinc-500">Fuentes:</span>
              <ul className="mt-1 space-y-0.5">
                {v.fuentes.map((f, i) => (
                  <li key={i}>
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-600 underline underline-offset-2 hover:text-blue-800"
                    >
                      {f.nombre}
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
