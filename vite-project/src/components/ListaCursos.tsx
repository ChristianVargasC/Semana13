import { useState, useEffect } from "react";
import { useTema } from "../contexts/TemaContext";
// Tipo para un 'curso' (usando los posts de JSONPlaceholder)
interface Curso {
id: number;
title: string; // lo usaremos como nombre del curso
body: string; // descripcion breve
}
interface Props {
busqueda: string; // filtro del buscador
onFavoritoChange: (n: number) => void; // notifica cuantos favoritos hay
}
function ListaCursos({ busqueda, onFavoritoChange }: Props) {
const { tema } = useTema(); // useContext
const [cursos, setCursos] = useState<Curso[]>([]); // useState - datos
const [cargando, setCargando] = useState(true); // useState - carga
const [error, setError] = useState<string | null>(null);
const [favoritos, setFavoritos] = useState<Set<number>>(new Set());
// useEffect + fetch — patron useResource
useEffect(() => {
fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
.then(res => {
if (!res.ok) throw new Error("Error al obtener cursos");
return res.json();
})
.then((data: Curso[]) => {
setCursos(data);
setCargando(false);
})
.catch(err => {
setError(err.message);
setCargando(false);
});
}, []); // [] = solo al montar
function toggleFavorito(id: number) {
setFavoritos(prev => {
const nuevo = new Set(prev);
if (nuevo.has(id)) nuevo.delete(id);
else nuevo.add(id);
onFavoritoChange(nuevo.size); // notifica al padre
return nuevo;
});
}
// Filtrar por busqueda
const cursosFiltrados = cursos.filter(c =>
c.title.toLowerCase().includes(busqueda.toLowerCase())
);
if (cargando) return <p>Cargando cursos desde la API...</p>;
if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
return (
<div style={{ background: tema === "claro" ? "#f9f9f9" : "skyblue" }}>
{cursosFiltrados.map(curso => (
<div key={curso.id} style={{
border: "1px solid #ccc", margin: "8px", padding: "12px",
background: favoritos.has(curso.id) ? "#fff3e0" : "white"
}}>
<h3 style={{ textTransform: "capitalize" }}>{curso.title}</h3>
<p>{curso.body.slice(0, 80)}...</p>
<button onClick={() => toggleFavorito(curso.id)}>
{favoritos.has(curso.id) ? "Quitar favorito" : "Agregar a favoritos"}
</button>
</div>
))}
</div>
);
}
export default ListaCursos;