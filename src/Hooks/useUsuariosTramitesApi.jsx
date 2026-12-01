import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/UsuariosTramites";

export default function useUsuariosTramitesApi() {
    const [usuariosTramites, setUsuariosTramites] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [usuarioTramiteSeleccionado, setUsuarioTramiteSeleccionado] = useState(null);

    const obtenerUsuariosTramites = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los usuarios y trámites");
        const datos = await respuesta.json();
        setUsuariosTramites(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerUsuariosTramitesEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los usuarios y trámites eliminados");
        const datos = await respuesta.json();
        setUsuariosTramites(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerUsuarioTramitePorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el registro");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearUsuarioTramite = useCallback(async (usuarioTramite) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuarioTramite),
        });
        if (!respuesta.ok) throw new Error("Error al crear el registro");
        const nuevoUsuarioTramite = await respuesta.json();
        setUsuariosTramites((usuariosTramitesActuales) => [...usuariosTramitesActuales, nuevoUsuarioTramite]);
        return nuevoUsuarioTramite;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarUsuarioTramite = useCallback(async (id, usuarioTramite) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuarioTramite),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el registro");
        setUsuariosTramites((usuariosTramitesActuales) =>
        usuariosTramitesActuales.map((x) => (x.id === id ? { ...x, ...usuarioTramite } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarUsuarioTramite = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el registro");
        setUsuariosTramites((usuariosTramitesActuales) => usuariosTramitesActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarUsuarioTramite = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el registro");
        setUsuariosTramites((usuariosTramitesActuales) => usuariosTramitesActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerUsuariosTramites();
    }, [obtenerUsuariosTramites]);

    return {
    usuariosTramites,
    cargando,
    error,
    usuarioTramiteSeleccionado,
    setUsuarioTramiteSeleccionado,
    obtenerUsuariosTramites,
    obtenerUsuariosTramitesEliminados,
    obtenerUsuarioTramitePorId,
    crearUsuarioTramite,
    actualizarUsuarioTramite,
    eliminarUsuarioTramite,
    RestaurarUsuarioTramite,
    };
}
