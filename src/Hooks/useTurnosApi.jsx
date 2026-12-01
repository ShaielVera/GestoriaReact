import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Turnos";

export default function useTurnosApi() {
    const [turnos, setTurnos] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);

    const obtenerTurnos = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los turnos");
        const datos = await respuesta.json();
        setTurnos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerTurnosEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los turnos eliminados");
        const datos = await respuesta.json();
        setTurnos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerTurnoPorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el turno");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearTurno = useCallback(async (turno) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(turno),
        });
        if (!respuesta.ok) throw new Error("Error al crear el turno");
        const nuevoTurno = await respuesta.json();
        setTurnos((turnosActuales) => [...turnosActuales, nuevoTurno]);
        return nuevoTurno;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarTurno = useCallback(async (id, turno) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(turno),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el turno");
        setTurnos((turnosActuales) =>
        turnosActuales.map((x) => (x.id === id ? { ...x, ...turno } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarTurno = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el turno");
        setTurnos((turnosActuales) => turnosActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarTurno = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el turno");
        setTurnos((turnosActuales) => turnosActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerTurnos();
    }, [obtenerTurnos]);

    return {
    turnos,
    cargando,
    error,
    turnoSeleccionado,
    setTurnoSeleccionado,
    obtenerTurnos,
    obtenerTurnosEliminados,
    obtenerTurnoPorId,
    crearTurno,
    actualizarTurno,
    eliminarTurno,
    RestaurarTurno,
    };
}
