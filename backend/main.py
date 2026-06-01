import json
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from models import Noticia, RatingRequest, RatingResponse
from data.news import noticias

app = FastAPI(title="Noticias Chile API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

RATINGS_FILE = os.path.join(os.path.dirname(__file__), "ratings.json")

def _cargar_ratings() -> dict:
    if not os.path.exists(RATINGS_FILE):
        return {}
    with open(RATINGS_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def _guardar_ratings(data: dict):
    with open(RATINGS_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def _calcular_promedio(ratings_list: list) -> float:
    if not ratings_list:
        return 0.0
    puntajes = [r["puntaje"] if isinstance(r, dict) else r for r in ratings_list]
    return round(sum(puntajes) / len(puntajes), 1)

@app.get("/api/noticias")
def listar_noticias(categoria: Optional[str] = None):
    data = _cargar_ratings()
    resultado = []
    for n in noticias:
        if categoria and n["categoria"].lower() != categoria.lower():
            continue
        entry = data.get(str(n["id"]), {})
        ratings_list = entry.get("ratings", [])
        n_copy = n.copy()
        n_copy["rating_promedio"] = _calcular_promedio(ratings_list)
        n_copy["total_votos"] = len(ratings_list)
        resultado.append(n_copy)
    return resultado

@app.get("/api/noticias/{noticia_id}")
def obtener_noticia(noticia_id: int):
    n = next((n for n in noticias if n["id"] == noticia_id), None)
    if not n:
        raise HTTPException(status_code=404, detail="Noticia no encontrada")
    data = _cargar_ratings()
    entry = data.get(str(noticia_id), {})
    ratings_list = entry.get("ratings", [])
    n_copy = n.copy()
    n_copy["rating_promedio"] = _calcular_promedio(ratings_list)
    n_copy["total_votos"] = len(ratings_list)
    return n_copy

@app.get("/api/noticias/{noticia_id}/rating")
def obtener_rating(noticia_id: int):
    data = _cargar_ratings()
    entry = data.get(str(noticia_id), {})
    ratings_list = entry.get("ratings", [])
    return RatingResponse(promedio=_calcular_promedio(ratings_list), total_votos=len(ratings_list))

@app.post("/api/noticias/{noticia_id}/rating", status_code=201)
def enviar_rating(noticia_id: int, body: RatingRequest):
    if body.puntaje < 1 or body.puntaje > 5:
        raise HTTPException(status_code=400, detail="El puntaje debe estar entre 1 y 5")
    n = next((n for n in noticias if n["id"] == noticia_id), None)
    if not n:
        raise HTTPException(status_code=404, detail="Noticia no encontrada")
    data = _cargar_ratings()
    key = str(noticia_id)
    if key not in data:
        data[key] = {"ratings": []}
    data[key]["ratings"].append({"puntaje": body.puntaje, "comentario": body.comentario})
    _guardar_ratings(data)
    ratings_list = data[key]["ratings"]
    return RatingResponse(promedio=_calcular_promedio(ratings_list), total_votos=len(ratings_list))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
