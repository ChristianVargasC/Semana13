import { useState } from "react"; // Hook de Estado
// useContext — usado dentro de Buscador y ListaCursos via useTema()
// useRef — usado dentro de Buscador
// useEffect + fetch — patron useResource dentro de ListaCursos
import Buscador from "./components/Buscador";
import ListaCursos from "./components/ListaCursos";
import { useTema } from "./contexts/TemaContext";
import "./App.css";
function App() {
// useState — contador de favoritos (estado en el nivel raiz de la app)
const [totalFavoritos, setTotalFavoritos] = useState(0);
const [busqueda, setBusqueda] = useState("");
const { tema } = useTema(); // useContext — tema para estilos raiz
return (
<div style={{
minHeight: "100vh",
background: tema === "claro" ? "green" : "skyblue",
color: tema === "claro" ? "black" : "black",
fontFamily: "Arial, sans-serif"
}}>
{/* ENCABEZADO */}
<header
  style={{
    background: tema === "claro" ? "green" : "skyblue",
    color: "white",
    padding: "16px 24px",
  }}
>
  <h1 style={{ margin: 0 }}>Portal de Cursos UTP</h1>
  <p style={{ margin: "4px 0 0 0" }}>
    Favoritos seleccionados: {totalFavoritos}
  </p>
</header>
{/* BUSCADOR — contiene useRef + useContext */}
<Buscador onBuscar={setBusqueda} />
{/* LISTA — contiene useEffect + fetch + useContext */}
<main style={{ padding: "16px" }}>
<ListaCursos
busqueda={busqueda}
onFavoritoChange={setTotalFavoritos}
/>
</main>
</div>
);
}
export default App;
// RESUMEN DE HOOKS USADOS EN ESTE PROYECTO:
// useState — totalFavoritos, busqueda (App.tsx)
// cursos, cargando, error, favoritos, valor (ListaCursos + Buscador)
// useContext — useTema() en App, Buscador y ListaCursos
// useRef — inputRef (Buscador.tsx) — foco automatico al cargar
// useEffect — carga de API en ListaCursos, foco inicial en Buscador