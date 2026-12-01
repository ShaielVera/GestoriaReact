import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Pagos";

export default function usePagosApi() {
    const [pagos, setPagos] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [pagoSeleccionado, setPagoSeleccionado] = useState(null);

    const obtenerPagos = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los pagos");
        const datos = await respuesta.json();
        setPagos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerPagosEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los pagos eliminados");
        const datos = await respuesta.json();
        setPagos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerPagoPorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el pago");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearPago = useCallback(async (pago) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pago),
        });
        if (!respuesta.ok) throw new Error("Error al crear el pago");
        const nuevoPago = await respuesta.json();
        setPagos((pagosActuales) => [...pagosActuales, nuevoPago]);
        return nuevoPago;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarPago = useCallback(async (id, pago) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pago),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el pago");
        setPagos((pagosActuales) =>
        pagosActuales.map((x) => (x.id === id ? { ...x, ...pago } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarPago = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el pago");
        setPagos((pagosActuales) => pagosActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarPago = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el pago");
        setPagos((pagosActuales) => pagosActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerPagos();
    }, [obtenerPagos]);

    return {
    pagos,
    cargando,
    error,
    pagoSeleccionado,
    setPagoSeleccionado,
    obtenerPagos,
    obtenerPagosEliminados,
    obtenerPagoPorId,
    crearPago,
    actualizarPago,
    eliminarPago,
    RestaurarPago,
    };
}
