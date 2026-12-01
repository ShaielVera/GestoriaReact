import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Button, TableRow, TableCell } from "@mui/material";

export default function Empleado ({ empleado, onEliminar, onSeleccionar, onModificar, mostrarEliminados, onRestaurar }) {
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
    title: '¿Restaurar empleado?',
    text: "El empleado volverá a la lista de empleados activos.",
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
            'El empleado ha sido eliminado.',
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
            'El empleado ha sido restaurado.',
            'success'
            )
        }
        });
}
        return (
        <TableRow>
        <TableCell>{empleado.id}</TableCell>
        <TableCell>{empleado.nombre}</TableCell>
        <TableCell>{empleado.apellido}</TableCell>
        <TableCell>{empleado.cargo}</TableCell>
        <TableCell>{empleado.telefono}</TableCell>
        <TableCell>
        {mostrarEliminados ? (
        <Button variant="contained" color="primary" size="small" onClick={() => onRestaurarAdvertencia(empleado.id)}>
            Restaurar
        </Button>
        ) : (
        <>
            <Button variant="contained" color="primary" size="small" onClick={() => {
            onSeleccionar(empleado);
            onModificar(true);
            }}>
            Modificar
            </Button>
            {' '}
            <Button variant="contained" color="error" size="small" onClick={() => onEliminarAdvertencia(empleado.id)}>
            Eliminar
            </Button>
        </>
        )}
        </TableCell>
        </TableRow>
    );
}
