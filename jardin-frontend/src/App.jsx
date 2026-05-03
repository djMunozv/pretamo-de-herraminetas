import { useEffect, useState } from "react";
import "./App.css";
import FormularioNinos from "./components/FormularioNinos";
import ListaNinos from "./components/ListaNinos";
import { getNinos } from "./services/api";

function App() {
  const [ninos, setNinos] = useState([]);

  const cargarNinos = async () => {
    try {
      const res = await getNinos();
      setNinos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarNinos();
  }, []);

  return (
    <div>
      <h1>Sistema de Préstamo de Herramientas</h1>

      <FormularioNinos onCreated={cargarNinos} />

      <ListaNinos data={ninos} onDeleted={cargarNinos} />
    </div>
  );
}

export default App;
