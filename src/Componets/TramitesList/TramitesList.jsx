import Tramite from "../Tramite/Tramite.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useTramitesApi from "../../Hooks/useTramitesApi";
import useVehiculosApi from "../../Hooks/useVehiculosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function TramitesList() {
    const {
        tramites,
        cargando,
        error,
        eliminarTramite,
        crearTramite,
        tramiteSeleccionado,
        setTramiteSeleccionado,
        actualizarTramite,
        obtenerTramites,
        obtenerTramitesEliminados,
        RestaurarTramite,
    } = useTramitesApi();
    //traemos vehiculos para llenar el combo del formulario
    const { vehiculos } = useVehiculosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarTramite(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerTramites();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Trámites</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Trámite" />
                <CardContent>
                    <label htmlFor="tipoTramite">Tipo de trámite:</label>
                    <input type="text" id="tipoTramite" name="tipoTramite"
                    defaultValue={tramiteSeleccionado ? tramiteSeleccionado.tipoTramite : ""} />
                    <br/>
                    <label htmlFor="estado">Estado:</label>
                    <input type="text" id="estado" name="estado"
                    defaultValue={tramiteSeleccionado ? tramiteSeleccionado.estado : ""} />
                    <br/>
                    <label htmlFor="fechaInicio">Fecha de inicio:</label>
                    <input type="date" id="fechaInicio" name="fechaInicio"
                    defaultValue={tramiteSeleccionado ? tramiteSeleccionado.fechaInicio : ""} />
                    <br/>
                    <label htmlFor="vehiculoId">Vehículo:</label>
                    <select id="vehiculoId" name="vehiculoId"
                    defaultValue={tramiteSeleccionado ? tramiteSeleccionado.vehiculoId : ""}>
                        {vehiculos.map((vehiculo) => (
                            <option key={vehiculo.id} value={vehiculo.id}>{vehiculo.patente} - {vehiculo.marca} {vehiculo.modelo}</option>
                        ))}
                    </select>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoTramite = {
                    tipoTramite: (document.getElementById("tipoTramite")).value,
                    estado: (document.getElementById("estado")).value,
                    fechaInicio: (document.getElementById("fechaInicio")).value,
                    vehiculoId: parseInt((document.getElementById("vehiculoId")).value),
                };
                if (tramiteSeleccionado) {
                    await actualizarTramite(tramiteSeleccionado.id, {...nuevoTramite, id: tramiteSeleccionado.id});
                    setTramiteSeleccionado(null);
                } else {
                    await crearTramite(nuevoTramite);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerTramites();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setTramiteSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los trámites</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setTramiteSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Trámite
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerTramitesEliminados();
                } else {
                    await obtenerTramites();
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
                <TableCell><b>Tipo de trámite</b></TableCell>
                <TableCell><b>Estado</b></TableCell>
                <TableCell><b>Fecha de inicio</b></TableCell>
                <TableCell><b>Patente</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {tramites.map((tramite) => (
                <Tramite
                key={tramite.id}
                tramite={tramite}
                onEliminar={eliminarTramite}
                onSeleccionar={setTramiteSeleccionado}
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
