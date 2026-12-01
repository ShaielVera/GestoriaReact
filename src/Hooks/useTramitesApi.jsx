import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Tramites";

export default function useTramitesApi() {
    const [tramites, setTramites] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [tramiteSeleccionado, setTramiteSeleccionado] = useState(null);

    const obtenerTramites = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los trámites");
        const datos = await respuesta.json();
        setTramites(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerTramitesEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los trámites eliminados");
        const datos = await respuesta.json();
        setTramites(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerTramitePorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el trámite");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearTramite = useCallback(async (tramite) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tramite),
        });
        if (!respuesta.ok) throw new Error("Error al crear el trámite");
        const nuevoTramite = await respuesta.json();
        setTramites((tramitesActuales) => [...tramitesActuales, nuevoTramite]);
        return nuevoTramite;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarTramite = useCallback(async (id, tramite) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tramite),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el trámite");
        setTramites((tramitesActuales) =>
        tramitesActuales.map((x) => (x.id === id ? { ...x, ...tramite } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarTramite = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el trámite");
        setTramites((tramitesActuales) => tramitesActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarTramite = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el trámite");
        setTramites((tramitesActuales) => tramitesActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerTramites();
    }, [obtenerTramites]);

    return {
    tramites,
    cargando,
    error,
    tramiteSeleccionado,
    setTramiteSeleccionado,
    obtenerTramites,
    obtenerTramitesEliminados,
    obtenerTramitePorId,
    crearTramite,
    actualizarTramite,
    eliminarTramite,
    RestaurarTramite,
    };
}
