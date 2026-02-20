
import { useState, useEffect } from "react";
import "./App.css";
import FormularioContacto from "./components/FormularioContacto";
import ContactoCard from "./components/ContactoCard";

export default function App() {
  // Inicialización: intentamos cargar de localStorage, si no hay nada, iniciamos array vacío
  const contactosGuardados = JSON.parse(localStorage.getItem("contactos")) || [];
  const [contactos, setContactos] = useState(contactosGuardados);

  // Efecto para guardar automáticamente cada vez que la lista cambie
  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(contactos));
  }, [contactos]);

  const agregarContacto = (nuevo) => {
    // Evitamos duplicados por correo
    if (contactos.find(c => c.correo === nuevo.correo)) {
      alert("Este contacto ya existe.");
      return;
    }
    setContactos((prev) => [...prev, nuevo]);
  };

  const eliminarContacto = (correo) => {
    setContactos((prev) => prev.filter((c) => c.correo !== correo));
  };

  return (
    <main className="app-container">
      <h1 className="app-title">Agenda ADSO v3</h1>
      <p className="subtitulo">
        Persistencia con localStorage + UI moderna
      </p>

      <FormularioContacto onAgregar={agregarContacto} />

      <section className="lista-contactos">
        {contactos.length === 0 ? (
          <p style={{ textAlign: 'center', opacity: 0.6 }}>No hay contactos en la agenda.</p>
        ) : (
          contactos.map((c) => (
            <ContactoCard
              key={c.correo}
              {...c}
              onEliminar={eliminarContacto}
            />
          ))
        )}
      </section>
    </main>
  );
}


