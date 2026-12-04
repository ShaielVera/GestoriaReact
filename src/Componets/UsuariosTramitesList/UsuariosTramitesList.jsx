import UsuarioTramite from "../UsuarioTramite/UsuarioTramite.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useUsuariosTramitesApi from "../../Hooks/useUsuariosTramitesApi";
import useUsuariosApi from "../../Hooks/useUsuariosApi";
import useTramitesApi from "../../Hooks/useTramitesApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function UsuariosTramitesList() {
    const {
        usuariosTramites,
        cargando,
        error,
        eliminarUsuarioTramite,
        crearUsuarioTramite,
        usuarioTramiteSeleccionado,
        setUsuarioTramiteSeleccionado,
        actualizarUsuarioTramite,
        obtenerUsuariosTramites,
        obtenerUsuariosTramitesEliminados,
        RestaurarUsuarioTramite,
    } = useUsuariosTramitesApi();
    //traemos usuarios para llenar el combo del formulario
    const { usuarios } = useUsuariosApi();
    //traemos tramites para llenar el combo del formulario
    const { tramites } = useTramitesApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarUsuarioTramite(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerUsuariosTramites();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Usuarios y Trámites</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Usuario/Trámite" />
                <CardContent>
                    <label htmlFor="usuarioId">Usuario:</label>
                    <select id="usuarioId" name="usuarioId"
                    defaultValue={usuarioTramiteSeleccionado ? usuarioTramiteSeleccionado.usuarioId : ""}>
                        {usuarios.map((usuario) => (
                            <option key={usuario.id} value={usuario.id}>{usuario.nombre} {usuario.apellido}</option>
                        ))}
                    </select>
                    <br/>
                    <label htmlFor="tramiteId">Trámite:</label>
                    <select id="tramiteId" name="tramiteId"
                    defaultValue={usuarioTramiteSeleccionado ? usuarioTramiteSeleccionado.tramiteId : ""}>
                        {tramites.map((tramite) => (
                            <option key={tramite.id} value={tramite.id}>{tramite.tipoTramite} - {tramite.vehiculo?.patente}</option>
                        ))}
                    </select>
                    <br/>
                    <label htmlFor="rolUsuario">Rol:</label>
                    <select id="rolUsuario" name="rolUsuario"
                    defaultValue={usuarioTramiteSeleccionado ? usuarioTramiteSeleccionado.rolUsuario : ""}>
                        <option value="Titular">Titular</option>
                        <option value="Comprador">Comprador</option>
                        <option value="Vendedor">Vendedor</option>
                        <option value="Solicitante">Solicitante</option>
                    </select>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoUsuarioTramite = {
                    usuarioId: parseInt((document.getElementById("usuarioId")).value),
                    tramiteId: parseInt((document.getElementById("tramiteId")).value),
                    rolUsuario: (document.getElementById("rolUsuario")).value,
                };
                if (usuarioTramiteSeleccionado) {
                    await actualizarUsuarioTramite(usuarioTramiteSeleccionado.id, {...nuevoUsuarioTramite, id: usuarioTramiteSeleccionado.id});
                    setUsuarioTramiteSeleccionado(null);
                } else {
                    await crearUsuarioTramite(nuevoUsuarioTramite);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerUsuariosTramites();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setUsuarioTramiteSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los usuarios y trámites</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setUsuarioTramiteSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Usuario/Trámite
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerUsuariosTramitesEliminados();
                } else {
                    await obtenerUsuariosTramites();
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
                <TableCell><b>Usuario</b></TableCell>
                <TableCell><b>Trámite</b></TableCell>
                <TableCell><b>Patente</b></TableCell>
                <TableCell><b>Rol</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {usuariosTramites.map((usuarioTramite) => (
                <UsuarioTramite
                key={usuarioTramite.id}
                usuarioTramite={usuarioTramite}
                onEliminar={eliminarUsuarioTramite}
                onSeleccionar={setUsuarioTramiteSeleccionado}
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
