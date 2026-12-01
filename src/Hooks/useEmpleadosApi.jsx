import { useState, useEffect, useCallback } from "react";

const URL_BASE = "https://api-gestoria-shay-agencug8gyajd0hh.centralus-01.azurewebsites.net/api/Empleados";

export default function useEmpleadosApi() {
    const [empleados, setEmpleados] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);

    const obtenerEmpleados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE);
        if (!respuesta.ok) throw new Error("Error al obtener los empleados");
        const datos = await respuesta.json();
        setEmpleados(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerEmpleadosEliminados = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE+"/deleteds");
        if (!respuesta.ok) throw new Error("Error al obtener los empleados eliminados");
        const datos = await respuesta.json();
        setEmpleados(datos);
        return datos;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const obtenerEmpleadoPorId = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`);
        if (!respuesta.ok) throw new Error("Error al obtener el empleado");
        return await respuesta.json();
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const crearEmpleado = useCallback(async (empleado) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(empleado),
        });
        if (!respuesta.ok) throw new Error("Error al crear el empleado");
        const nuevoEmpleado = await respuesta.json();
        setEmpleados((empleadosActuales) => [...empleadosActuales, nuevoEmpleado]);
        return nuevoEmpleado;
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const actualizarEmpleado = useCallback(async (id, empleado) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(empleado),
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el empleado");
        setEmpleados((empleadosActuales) =>
        empleadosActuales.map((x) => (x.id === id ? { ...x, ...empleado } : x))
        );
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const eliminarEmpleado = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/${id}`, {
        method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el empleado");
        setEmpleados((empleadosActuales) => empleadosActuales.filter((x) => x.id !== id));
    } catch (err) {
        setError(err.message);
    } finally {
        setCargando(false);
    }
    }, []);

    const RestaurarEmpleado = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
        const respuesta = await fetch(`${URL_BASE}/restore/${id}`, {
        method: "PUT",
        });
        if (!respuesta.ok) throw new Error("Error al restaurar el empleado");
        setEmpleados((empleadosActuales) => empleadosActuales.filter((x) => x.id !== id));
        return true;
    } catch (err) {
        setError(err.message);
        return false;
    } finally {
        setCargando(false);
    }
    }, []);

    useEffect(() => {
    obtenerEmpleados();
    }, [obtenerEmpleados]);

    return {
    empleados,
    cargando,
    error,
    empleadoSeleccionado,
    setEmpleadoSeleccionado,
    obtenerEmpleados,
    obtenerEmpleadosEliminados,
    obtenerEmpleadoPorId,
    crearEmpleado,
    actualizarEmpleado,
    eliminarEmpleado,
    RestaurarEmpleado,
    };
}
