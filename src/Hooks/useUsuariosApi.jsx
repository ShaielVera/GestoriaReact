import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Usuarios";

export default function useUsuariosApi() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

    const obtenerUsuarios = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los usuarios");
        const datos = await respuesta.json();
        setUsuarios(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerUsuariosEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los usuarios eliminados");
        const datos = await respuesta.json();
        setUsuarios(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerUsuarioPorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el usuario");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearUsuario = useCallback(async (usuario) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
        });
        if (!respuesta.ok) throw new Error("Error al crear el usuario");
        const nuevoUsuario = await respuesta.json();
        setUsuarios((usuariosActuales) => [...usuariosActuales, nuevoUsuario]);
        return nuevoUsuario;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarUsuario = useCallback(async (id, usuario) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el usuario");
        setUsuarios((usuariosActuales) =>
        usuariosActuales.map((x) => (x.id === id ? { ...x, ...usuario } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarUsuario = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el usuario");
        setUsuarios((usuariosActuales) => usuariosActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarUsuario = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el usuario");
        setUsuarios((usuariosActuales) => usuariosActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerUsuarios();
    }, [obtenerUsuarios]);

    return {
    usuarios,
    cargando,
    error,
    usuarioSeleccionado,
    setUsuarioSeleccionado,
    obtenerUsuarios,
    obtenerUsuariosEliminados,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    RestaurarUsuario,
    };
}
