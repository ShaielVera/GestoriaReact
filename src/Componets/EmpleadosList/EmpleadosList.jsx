import Empleado from "../Empleado/Empleado.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useEmpleadosApi from "../../Hooks/useEmpleadosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function EmpleadosList() {
    const {
        empleados,
        cargando,
        error,
        eliminarEmpleado,
        crearEmpleado,
        empleadoSeleccionado,
        setEmpleadoSeleccionado,
        actualizarEmpleado,
        obtenerEmpleados,
        obtenerEmpleadosEliminados,
        RestaurarEmpleado,
    } = useEmpleadosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarEmpleado(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerEmpleados();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Empleados</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Empleado" />
                <CardContent>
                    <label htmlFor="nombre">Nombre:</label>
                    <input type="text" id="nombre" name="nombre"
                    defaultValue={empleadoSeleccionado ? empleadoSeleccionado.nombre : ""} />
                    <br/>
                    <label htmlFor="apellido">Apellido:</label>
                    <input type="text" id="apellido" name="apellido"
                    defaultValue={empleadoSeleccionado ? empleadoSeleccionado.apellido : ""} />
                    <br/>
                    <label htmlFor="cargo">Cargo:</label>
                    <input type="text" id="cargo" name="cargo"
                    defaultValue={empleadoSeleccionado ? empleadoSeleccionado.cargo : ""} />
                    <br/>
                    <label htmlFor="telefono">Teléfono:</label>
                    <input type="text" id="telefono" name="telefono"
                    defaultValue={empleadoSeleccionado ? empleadoSeleccionado.telefono : ""} />
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoEmpleado = {
                    nombre: (document.getElementById("nombre")).value,
                    apellido: (document.getElementById("apellido")).value,
                    cargo: (document.getElementById("cargo")).value,
                    telefono: (document.getElementById("telefono")).value,
                };
                if (empleadoSeleccionado) {
                    await actualizarEmpleado(empleadoSeleccionado.id, {...nuevoEmpleado, id: empleadoSeleccionado.id});
                    setEmpleadoSeleccionado(null);
                } else {
                    await crearEmpleado(nuevoEmpleado);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerEmpleados();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setEmpleadoSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los empleados</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setEmpleadoSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Empleado
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerEmpleadosEliminados();
                } else {
                    await obtenerEmpleados();
                }
                }}>
                {mostrarEliminados ? "Ver Activos" : "Ver Eliminados"}
            </Button>
        </div>

        <TableContainer component={Paper}>
        <Table>
            <TableHead>
            <TableRow>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Nombre</b></TableCell>
                <TableCell><b>Apellido</b></TableCell>
                <TableCell><b>Cargo</b></TableCell>
                <TableCell><b>Teléfono</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {empleados.map((empleado) => (
                <Empleado
                key={empleado.id}
                empleado={empleado}
                onEliminar={eliminarEmpleado}
                onSeleccionar={setEmpleadoSeleccionado}
                onModificar={setMostrarFormulario}
                mostrarEliminados={mostrarEliminados}
                onRestaurar={restaurarYMostrarActivos}
                />
            ))}
            </TableBody>
        </Table>
        </TableContainer>
        </div>
    )}
    </div>
    );
}
