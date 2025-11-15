import { useState } from "react";

const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setExito("");

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    if (!correoValido) {
      setError("Por favor ingresa un correo válido.");
      return;
    }

    if (contraseña.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (contraseña !== confirmar) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setExito(`Registro exitoso 🎉 ¡Bienvenida, ${nombre}!`);
    setNombre("");
    setCorreo("");
    setContraseña("");
    setConfirmar("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md border border-gray-300"
      >
        <h1 className="text-xl font-semibold mb-6 text-pink-600 text-center">
           Formulario de Registro 
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}

        {exito && (
          <div className="bg-green-100 text-green-700 p-2 rounded mb-4 text-sm text-center">
            {exito}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-1">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pink-300 text-sm"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-1">Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pink-300 text-sm"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-1">Contraseña</label>
          <input
            type="password"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pink-300 text-sm"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-1">Confirmar contraseña</label>
          <input
            type="password"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pink-300 text-sm"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-400 text-white py-2 rounded hover:bg-pink-500 transition-colors text-sm font-medium"
        >
          Registrar
        </button>
      </form>
    </div>
  );
};

export default Registro;
