import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Button, TableRow, TableCell } from "@mui/material";

export default function Turno ({ turno, onEliminar, onSeleccionar, onModificar, mostrarEliminados, onRestaurar }) {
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
    title: '¿Restaurar turno?',
    text: "El turno volverá a la lista de turnos activos.",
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
            'El turno ha sido eliminado.',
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
            'El turno ha sido restaurado.',
            'success'
            )
        }
        });
}
        return (
        <TableRow>
        <TableCell>{turno.id}</TableCell>
        <TableCell>{turno.fecha}</TableCell>
        <TableCell>{turno.hora.substring(0, 5)}</TableCell>
        <TableCell>{turno.tramite?.tipoTramite}</TableCell>
        <TableCell>{turno.tramite?.vehiculo?.patente}</TableCell>
        <TableCell>{turno.empleado?.nombre} {turno.empleado?.apellido}</TableCell>
        <TableCell>
        {mostrarEliminados ? (
        <Button variant="contained" color="primary" size="small" onClick={() => onRestaurarAdvertencia(turno.id)}>
            Restaurar
        </Button>
        ) : (
        <>
            <Button variant="contained" color="primary" size="small" onClick={() => {
            onSeleccionar(turno);
            onModificar(true);
            }}>
            Modificar
            </Button>
            {' '}
            <Button variant="contained" color="error" size="small" onClick={() => onEliminarAdvertencia(turno.id)}>
            Eliminar
            </Button>
        </>
        )}
        </TableCell>
        </TableRow>
    );
}
