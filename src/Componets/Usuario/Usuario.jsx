import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Button, TableRow, TableCell } from "@mui/material";

export default function Usuario ({ usuario, onEliminar, onSeleccionar, onModificar, mostrarEliminados, onRestaurar }) {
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
    title: '¿Restaurar usuario?',
    text: "El usuario volverá a la lista de usuarios activos.",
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
            'El usuario ha sido eliminado.',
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
            'El usuario ha sido restaurado.',
            'success'
            )
        }
        });
}
        return (
        <TableRow>
        <TableCell>{usuario.id}</TableCell>
        <TableCell>{usuario.nombre}</TableCell>
        <TableCell>{usuario.apellido}</TableCell>
        <TableCell>{usuario.dni}</TableCell>
        <TableCell>{usuario.telefono}</TableCell>
        <TableCell>
        {mostrarEliminados ? (
        <Button variant="contained" color="primary" size="small" onClick={() => onRestaurarAdvertencia(usuario.id)}>
            Restaurar
        </Button>
        ) : (
        <>
            <Button variant="contained" color="primary" size="small" onClick={() => {
            onSeleccionar(usuario);
            onModificar(true);
            }}>
            Modificar
            </Button>
            {' '}
            <Button variant="contained" color="error" size="small" onClick={() => onEliminarAdvertencia(usuario.id)}>
            Eliminar
            </Button>
        </>
        )}
        </TableCell>
        </TableRow>
    );
}
