import { useRef, useState, useEffect } from "react";
import { useTema } from "../contexts/TemaContext";

interface Props {
  onBuscar: (termino: string) => void;
}

function Buscador({ onBuscar }: Props) {
  const { tema, toggleTema } = useTema(); // useContext — lee el tema
  const inputRef = useRef<HTMLInputElement>(null); // useRef — referencia al input
  const [valor, setValor] = useState(""); // useState — valor del input

  // useEffect — ejecuta el foco al montar el componente
  useEffect(() => {
    inputRef.current?.focus(); // foco automático al cargar
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const texto = e.target.value;
    setValor(texto);
    onBuscar(texto); // notifica al padre
  }

  return (
    <div
      style={{
        background: tema === "claro" ? "#fff" : "#fff",
        padding: "16px",
      }}
    >
      <input
        ref={inputRef}
        value={valor}
        onChange={handleChange}
        placeholder="Buscar cursos..."
        style={{ width: "60%", padding: "8px", marginRight: "12px" }}
      />

      <button onClick={toggleTema}>
        Cambiar a tema {tema === "claro" ? "oscuro" : "claro"}
      </button>
    </div>
  );
}

export default Buscador;