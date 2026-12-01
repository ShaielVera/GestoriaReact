import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Button, TableRow, TableCell } from "@mui/material";

export default function UsuarioTramite ({ usuarioTramite, onEliminar, onSeleccionar, onModificar, mostrarEliminados, onRestaurar }) {
    const Swal2 = withReactContent(Swal);
    const configuracionVentana = {
    title: '¿Estás seguro?',
    text: "¡No podrás revertir esto!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, eliminarlo!'
    };
    const configuracionRestaurar = {
    title: '¿Restaurar registro?',
    text: "El registro volverá a la lista de usuarios y trámites activos.",
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, restaurarlo!',
    cancelButtonText: 'Cancelar'
    };
    const onEliminarAdvertencia = (id) => {
    Swal2.fire(configuracionVentana)
        .then((result) => {
        if (result.isConfirmed) {
            onEliminar(id);
            Swal2.fire(
            'Eliminado!',
            'El registro ha sido eliminado.',
            'success'
            )
        }
        });
}
    const onRestaurarAdvertencia = (id) => {
    Swal2.fire(configuracionRestaurar)
        .then((result) => {
        if (result.isConfirmed) {
            return onRestaurar(id);
        }
        return false;
        })
        .then((restaurado) => {
        if (restaurado) {
            Swal2.fire(
            'Restaurado!',
            'El registro ha sido restaurado.',
            'success'
            )
        }
        });
}
        return (
        <TableRow>
        <TableCell>{usuarioTramite.id}</TableCell>
        <TableCell>{usuarioTramite.usuario?.nombre} {usuarioTramite.usuario?.apellido}</TableCell>
        <TableCell>{usuarioTramite.tramite?.tipoTramite}</TableCell>
        <TableCell>{usuarioTramite.tramite?.vehiculo?.patente}</TableCell>
        <TableCell>{usuarioTramite.rolUsuario}</TableCell>
        <TableCell>
        {mostrarEliminados ? (
        <Button variant="contained" color="primary" size="small" onClick={() => onRestaurarAdvertencia(usuarioTramite.id)}>
            Restaurar
        </Button>
        ) : (
        <>
            <Button variant="contained" color="primary" size="small" onClick={() => {
            onSeleccionar(usuarioTramite);
            onModificar(true);
            }}>
            Modificar
            </Button>
            {' '}
            <Button variant="contained" color="error" size="small" onClick={() => onEliminarAdvertencia(usuarioTramite.id)}>
            Eliminar
            </Button>
        </>
        )}
        </TableCell>
        </TableRow>
    );
}
