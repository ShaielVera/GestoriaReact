import Pago from "../Pago/Pago.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import usePagosApi from "../../Hooks/usePagosApi";
import useTurnosApi from "../../Hooks/useTurnosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function PagosList() {
    const {
        pagos,
        cargando,
        error,
        eliminarPago,
        crearPago,
        pagoSeleccionado,
        setPagoSeleccionado,
        actualizarPago,
        obtenerPagos,
        obtenerPagosEliminados,
        RestaurarPago,
    } = usePagosApi();
    //traemos turnos para llenar el combo del formulario
    const { turnos } = useTurnosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarPago(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerPagos();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Pagos</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Pago" />
                <CardContent>
                    <label htmlFor="monto">Monto:</label>
                    <input type="number" id="monto" name="monto"
                    defaultValue={pagoSeleccionado ? pagoSeleccionado.monto : ""} />
                    <br/>
                    <label htmlFor="metodoPago">Método de pago:</label>
                    <input type="text" id="metodoPago" name="metodoPago"
                    defaultValue={pagoSeleccionado ? pagoSeleccionado.metodoPago : ""} />
                    <br/>
                    <label htmlFor="fechaPago">Fecha de pago:</label>
                    <input type="date" id="fechaPago" name="fechaPago"
                    defaultValue={pagoSeleccionado ? pagoSeleccionado.fechaPago : ""} />
                    <br/>
                    <label htmlFor="estadoPago">Estado:</label>
                    <input type="text" id="estadoPago" name="estadoPago"
                    defaultValue={pagoSeleccionado ? pagoSeleccionado.estadoPago : ""} />
                    <br/>
                    <label htmlFor="turnoId">Turno:</label>
                    <select id="turnoId" name="turnoId"
                    defaultValue={pagoSeleccionado ? pagoSeleccionado.turnoId : ""}>
                        {turnos.map((turno) => (
                            <option key={turno.id} value={turno.id}>{turno.fecha} {turno.hora.substring(0, 5)} - {turno.tramite?.tipoTramite}</option>
                        ))}
                        {/* si el turno del pago ya se cerro (pago "Pagado"), no esta en la lista: lo agregamos para no perderlo */}
                        {pagoSeleccionado && !turnos.some((turno) => turno.id === pagoSeleccionado.turnoId) && (
                            <option value={pagoSeleccionado.turnoId}>{pagoSeleccionado.turno?.fecha} {pagoSeleccionado.turno?.hora?.substring(0, 5)} - {pagoSeleccionado.turno?.tramite?.tipoTramite}</option>
                        )}
                    </select>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoPago = {
                    monto: parseFloat((document.getElementById("monto")).value),
                    metodoPago: (document.getElementById("metodoPago")).value,
                    fechaPago: (document.getElementById("fechaPago")).value,
                    estadoPago: (document.getElementById("estadoPago")).value,
                    turnoId: parseInt((document.getElementById("turnoId")).value),
                };
                if (pagoSeleccionado) {
                    await actualizarPago(pagoSeleccionado.id, {...nuevoPago, id: pagoSeleccionado.id});
                    setPagoSeleccionado(null);
                } else {
                    await crearPago(nuevoPago);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerPagos();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setPagoSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los pagos</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setPagoSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Pago
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerPagosEliminados();
                } else {
                    await obtenerPagos();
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
                <TableCell><b>Monto</b></TableCell>
                <TableCell><b>Método de pago</b></TableCell>
                <TableCell><b>Fecha de pago</b></TableCell>
                <TableCell><b>Estado</b></TableCell>
                <TableCell><b>Trámite</b></TableCell>
                <TableCell><b>Patente</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {pagos.map((pago) => (
                <Pago
                key={pago.id}
                pago={pago}
                onEliminar={eliminarPago}
                onSeleccionar={setPagoSeleccionado}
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
