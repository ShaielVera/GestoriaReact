import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Button, TableRow, TableCell } from "@mui/material";

export default function Vehiculo ({ vehiculo, onEliminar, onSeleccionar, onModificar, mostrarEliminados, onRestaurar }) {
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
    title: '¿Restaurar vehículo?',
    text: "El vehículo volverá a la lista de vehículos activos.",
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
            'El vehículo ha sido eliminado.',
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
            'El vehículo ha sido restaurado.',
            'success'
            )
        }
        });
}
        return (
        <TableRow>
        <TableCell>{vehiculo.id}</TableCell>
        <TableCell>{vehiculo.patente}</TableCell>
        <TableCell>{vehiculo.marca}</TableCell>
        <TableCell>{vehiculo.modelo}</TableCell>
        <TableCell>{vehiculo.tipo}</TableCell>
        <TableCell>{vehiculo.anio}</TableCell>
        <TableCell>{vehiculo.usuario?.nombre} {vehiculo.usuario?.apellido}</TableCell>
        <TableCell>
        {mostrarEliminados ? (
        <Button variant="contained" color="primary" size="small" onClick={() => onRestaurarAdvertencia(vehiculo.id)}>
            Restaurar
        </Button>
        ) : (
        <>
            <Button variant="contained" color="primary" size="small" onClick={() => {
            onSeleccionar(vehiculo);
            onModificar(true);
            }}>
            Modificar
            </Button>
            {' '}
            <Button variant="contained" color="error" size="small" onClick={() => onEliminarAdvertencia(vehiculo.id)}>
            Eliminar
            </Button>
        </>
        )}
        </TableCell>
        </TableRow>
    );
}
