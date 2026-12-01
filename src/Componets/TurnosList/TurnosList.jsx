import Turno from "../Turno/Turno.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useTurnosApi from "../../Hooks/useTurnosApi";
import useTramitesApi from "../../Hooks/useTramitesApi";
import useEmpleadosApi from "../../Hooks/useEmpleadosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function TurnosList() {
    const {
        turnos,
        cargando,
        error,
        eliminarTurno,
        crearTurno,
        turnoSeleccionado,
        setTurnoSeleccionado,
        actualizarTurno,
        obtenerTurnos,
        obtenerTurnosEliminados,
        RestaurarTurno,
    } = useTurnosApi();
    //traemos tramites para llenar el combo del formulario
    const { tramites } = useTramitesApi();
    //traemos empleados para llenar el combo del formulario
    const { empleados } = useEmpleadosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarTurno(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerTurnos();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Turnos</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Turno" />
                <CardContent>
                    <label htmlFor="fecha">Fecha:</label>
                    <input type="date" id="fecha" name="fecha"
                    defaultValue={turnoSeleccionado ? turnoSeleccionado.fecha : ""} />
                    <br/>
                    <label htmlFor="hora">Hora:</label>
                    <input type="time" id="hora" name="hora"
                    defaultValue={turnoSeleccionado ? turnoSeleccionado.hora.substring(0, 5) : ""} />
                    <br/>
                    <label htmlFor="tramiteId">Trámite:</label>
                    <select id="tramiteId" name="tramiteId"
                    defaultValue={turnoSeleccionado ? turnoSeleccionado.tramiteId : ""}>
                        {tramites.map((tramite) => (
                            <option key={tramite.id} value={tramite.id}>{tramite.tipoTramite} - {tramite.vehiculo?.patente}</option>
                        ))}
                    </select>
                    <br/>
                    <label htmlFor="empleadoId">Empleado:</label>
                    <select id="empleadoId" name="empleadoId"
                    defaultValue={turnoSeleccionado ? turnoSeleccionado.empleadoId : ""}>
                        {empleados.map((empleado) => (
                            <option key={empleado.id} value={empleado.id}>{empleado.nombre} {empleado.apellido}</option>
                        ))}
                    </select>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoTurno = {
                    fecha: (document.getElementById("fecha")).value,
                    hora: (document.getElementById("hora")).value + ":00",
                    tramiteId: parseInt((document.getElementById("tramiteId")).value),
                    empleadoId: parseInt((document.getElementById("empleadoId")).value),
                };
                if (turnoSeleccionado) {
                    await actualizarTurno(turnoSeleccionado.id, {...nuevoTurno, id: turnoSeleccionado.id});
                    setTurnoSeleccionado(null);
                } else {
                    await crearTurno(nuevoTurno);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerTurnos();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setTurnoSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los turnos</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setTurnoSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Turno
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerTurnosEliminados();
                } else {
                    await obtenerTurnos();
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
                <TableCell><b>Fecha</b></TableCell>
                <TableCell><b>Hora</b></TableCell>
                <TableCell><b>Trámite</b></TableCell>
                <TableCell><b>Patente</b></TableCell>
                <TableCell><b>Empleado</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {turnos.map((turno) => (
                <Turno
                key={turno.id}
                turno={turno}
                onEliminar={eliminarTurno}
                onSeleccionar={setTurnoSeleccionado}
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
