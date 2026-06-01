from pydantic import BaseModel
from typing import Optional

class FuenteVerificacion(BaseModel):
    nombre: str
    url: str

class Verificacion(BaseModel):
    texto: str
    estado: str  # "verdadero" | "impreciso" | "falso"
    explicacion: str
    fuentes: list[FuenteVerificacion]

class Noticia(BaseModel):
    id: int
    titulo: str
    bajada: str
    cuerpo: str
    autor: str
    fuente: str
    fecha: str
    imagen: str
    categoria: str
    rating_promedio: float = 0.0
    total_votos: int = 0
    verificaciones: list[Verificacion] = []

class RatingRequest(BaseModel):
    puntaje: int
    comentario: Optional[str] = None

class RatingEntry(BaseModel):
    puntaje: int
    comentario: Optional[str] = None

class RatingResponse(BaseModel):
    promedio: float
    total_votos: int
