import Usuario from "../Usuario/Usuario.jsx";
import { useState } from "react";
import Modal from "../Modal/Modal.jsx";
import useUsuariosApi from "../../Hooks/useUsuariosApi";
import { CircularProgress, Button, Card, CardContent, CardActions, CardHeader, Paper, Table, TableHead, TableBody, TableRow, TableCell, TableContainer } from "@mui/material";

export default function UsuariosList() {
    const {
        usuarios,
        cargando,
        error,
        eliminarUsuario,
        crearUsuario,
        usuarioSeleccionado,
        setUsuarioSeleccionado,
        actualizarUsuario,
        obtenerUsuarios,
        obtenerUsuariosEliminados,
        RestaurarUsuario,
    } = useUsuariosApi();
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);
    const restaurarYMostrarActivos = async (id) => {
        const restaurado = await RestaurarUsuario(id);
        if (restaurado) {
            setMostrarEliminados(false);
            await obtenerUsuarios();
        }
        return restaurado;
    };

    return (
    <div className="tabla">
    <h1 className="center">Usuarios</h1>
    <hr/>
        {mostrarFormulario && (
        <Modal>
            <Card>
                <CardHeader title="Agregar/Editar Usuario" />
                <CardContent>
                    <label htmlFor="nombre">Nombre:</label>
                    <input type="text" id="nombre" name="nombre"
                    defaultValue={usuarioSeleccionado ? usuarioSeleccionado.nombre : ""} />
                    <br/>
                    <label htmlFor="apellido">Apellido:</label>
                    <input type="text" id="apellido" name="apellido"
                    defaultValue={usuarioSeleccionado ? usuarioSeleccionado.apellido : ""} />
                    <br/>
                    <label htmlFor="dni">DNI:</label>
                    <input type="text" id="dni" name="dni"
                    defaultValue={usuarioSeleccionado ? usuarioSeleccionado.dni : ""} />
                    <br/>
                    <label htmlFor="telefono">Teléfono:</label>
                    <input type="text" id="telefono" name="telefono"
                    defaultValue={usuarioSeleccionado ? usuarioSeleccionado.telefono : ""} />
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={async () => {
                const nuevoUsuario = {
                    nombre: (document.getElementById("nombre")).value,
                    apellido: (document.getElementById("apellido")).value,
                    dni: (document.getElementById("dni")).value,
                    telefono: (document.getElementById("telefono")).value,
                };
                if (usuarioSeleccionado) {
                    await actualizarUsuario(usuarioSeleccionado.id, {...nuevoUsuario, id: usuarioSeleccionado.id});
                    setUsuarioSeleccionado(null);
                } else {
                    await crearUsuario(nuevoUsuario);
                }
                //volvemos a traer la lista para que se vean los datos relacionados
                await obtenerUsuarios();
                setMostrarFormulario(false);
                }}>
                Guardar
                </Button>

                <Button variant="outlined" onClick={() => {setUsuarioSeleccionado(null); setMostrarFormulario(false)}}>
                Cerrar
                </Button>
                </CardActions>
            </Card>
        </Modal>
    )}
    {cargando && <div className="center"><CircularProgress /></div>}
    {error && <p className="center">Error al cargar los usuarios</p>}
    {!cargando && !error && (
        <div>
        <div className="botones">
            {!mostrarEliminados && (
            <Button variant="contained" color="primary" onClick={() => {setUsuarioSeleccionado(null); setMostrarFormulario(true)}}>
                Crear Usuario
            </Button>
            )}
            <Button variant="outlined" onClick={async () => {
                setMostrarEliminados(!mostrarEliminados)
                if (!mostrarEliminados) {
                    await obtenerUsuariosEliminados();
                } else {
                    await obtenerUsuarios();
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
                <TableCell><b>DNI</b></TableCell>
                <TableCell><b>Teléfono</b></TableCell>
                <TableCell><b>Acciones</b></TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {usuarios.map((usuario) => (
                <Usuario
                key={usuario.id}
                usuario={usuario}
                onEliminar={eliminarUsuario}
                onSeleccionar={setUsuarioSeleccionado}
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
