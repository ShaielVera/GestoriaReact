import Vehiculo from "../Vehiculo/Vehiculo.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useVehiculosApi from "../../Hooks/useVehiculosApi";
import useUsuariosApi from "../../Hooks/useUsuariosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function VehiculosList() {
    const {
        vehiculos,
        cargando,
        error,
        eliminarVehiculo,
        crearVehiculo,
        vehiculoSeleccionado,
        setVehiculoSeleccionado,
        actualizarVehiculo,
        obtenerVehiculos,
        obtenerVehiculosEliminados,
        RestaurarVehiculo,
    } = useVehiculosApi();
    //traemos usuarios para llenar el combo del formulario
    const { usuarios } = useUsuariosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarVehiculo(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerVehiculos();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Vehículos</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Vehículo" />
                <CardContent>
                    <label htmlFor="patente">Patente:</label>
                    <input type="text" id="patente" name="patente"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.patente : ""} />
                    <br/>
                    <label htmlFor="marca">Marca:</label>
                    <input type="text" id="marca" name="marca"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.marca : ""} />
                    <br/>
                    <label htmlFor="modelo">Modelo:</label>
                    <input type="text" id="modelo" name="modelo"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.modelo : ""} />
                    <br/>
                    <label htmlFor="tipo">Tipo:</label>
                    <input type="text" id="tipo" name="tipo"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.tipo : ""} />
                    <br/>
                    <label htmlFor="anio">Año:</label>
                    <input type="number" id="anio" name="anio"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.anio : ""} />
                    <br/>
                    <label htmlFor="usuarioId">Dueño:</label>
                    <select id="usuarioId" name="usuarioId"
                    defaultValue={vehiculoSeleccionado ? vehiculoSeleccionado.usuarioId : ""}>
                        {usuarios.map((usuario) => (
                            <option key={usuario.id} value={usuario.id}>{usuario.nombre} {usuario.apellido}</option>
                        ))}
                    </select>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoVehiculo = {
                    patente: (document.getElementById("patente")).value,
                    marca: (document.getElementById("marca")).value,
                    modelo: (document.getElementById("modelo")).value,
                    tipo: (document.getElementById("tipo")).value,
                    anio: parseInt((document.getElementById("anio")).value),
                    usuarioId: parseInt((document.getElementById("usuarioId")).value),
                };
                if (vehiculoSeleccionado) {
                    await actualizarVehiculo(vehiculoSeleccionado.id, {...nuevoVehiculo, id: vehiculoSeleccionado.id});
                    setVehiculoSeleccionado(null);
                } else {
                    await crearVehiculo(nuevoVehiculo);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerVehiculos();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setVehiculoSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los vehículos</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setVehiculoSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Vehículo
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerVehiculosEliminados();
                } else {
                    await obtenerVehiculos();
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
                <TableCell><b>Patente</b></TableCell>
                <TableCell><b>Marca</b></TableCell>
                <TableCell><b>Modelo</b></TableCell>
                <TableCell><b>Tipo</b></TableCell>
                <TableCell><b>Año</b></TableCell>
                <TableCell><b>Dueño</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {vehiculos.map((vehiculo) => (
                <Vehiculo
                key={vehiculo.id}
                vehiculo={vehiculo}
                onEliminar={eliminarVehiculo}
                onSeleccionar={setVehiculoSeleccionado}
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
