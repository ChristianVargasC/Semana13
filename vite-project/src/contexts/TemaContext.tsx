import { createContext, useContext, useState } from "react";
// Tipo para el contexto
interface TemaContextType {
tema: "claro" | "oscuro";
toggleTema: () => void;
}
// Crear el contexto con valor inicial
export const TemaContext = createContext<TemaContextType>({
tema: "claro",
toggleTema: () => {},
});
// Provider — envuelve a todos los componentes que necesitan el contexto
export function TemaProvider({ children }: { children: React.ReactNode }) {
const [tema, setTema] = useState<"claro" | "oscuro">("claro");
function toggleTema() {
setTema(t => t === "claro" ? "oscuro" : "claro");
}
return (
<TemaContext.Provider value={{ tema, toggleTema }}>
{children}
</TemaContext.Provider>
);
}
// Hook personalizado para consumir el contexto facilmente
export function useTema() {
return useContext(TemaContext);
}