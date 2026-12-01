import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Vehiculos";

export default function useVehiculosApi() {
    const [vehiculos, setVehiculos] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);

    const obtenerVehiculos = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los vehículos");
        const datos = await respuesta.json();
        setVehiculos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerVehiculosEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los vehículos eliminados");
        const datos = await respuesta.json();
        setVehiculos(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerVehiculoPorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el vehículo");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearVehiculo = useCallback(async (vehiculo) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehiculo),
        });
        if (!respuesta.ok) throw new Error("Error al crear el vehículo");
        const nuevoVehiculo = await respuesta.json();
        setVehiculos((vehiculosActuales) => [...vehiculosActuales, nuevoVehiculo]);
        return nuevoVehiculo;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarVehiculo = useCallback(async (id, vehiculo) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehiculo),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el vehículo");
        setVehiculos((vehiculosActuales) =>
        vehiculosActuales.map((x) => (x.id === id ? { ...x, ...vehiculo } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarVehiculo = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el vehículo");
        setVehiculos((vehiculosActuales) => vehiculosActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarVehiculo = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el vehículo");
        setVehiculos((vehiculosActuales) => vehiculosActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerVehiculos();
    }, [obtenerVehiculos]);

    return {
    vehiculos,
    cargando,
    error,
    vehiculoSeleccionado,
    setVehiculoSeleccionado,
    obtenerVehiculos,
    obtenerVehiculosEliminados,
    obtenerVehiculoPorId,
    crearVehiculo,
    actualizarVehiculo,
    eliminarVehiculo,
    RestaurarVehiculo,
    };
}
