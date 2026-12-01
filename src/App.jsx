import { useState } from 'react'
import { Button } from '@mui/material'
import logo from './assets/logo.png'
import UsuariosList from './Componets/UsuariosList/UsuariosList.jsx'
import EmpleadosList from './Componets/EmpleadosList/EmpleadosList.jsx'
import VehiculosList from './Componets/VehiculosList/VehiculosList.jsx'
import TramitesList from './Componets/TramitesList/TramitesList.jsx'
import TurnosList from './Componets/TurnosList/TurnosList.jsx'
import PagosList from './Componets/PagosList/PagosList.jsx'
import UsuariosTramitesList from './Componets/UsuariosTramitesList/UsuariosTramitesList.jsx'

export default function App() {
  //guardamos que tabla se esta mostrando
  const [tabla, setTabla] = useState("usuarios")

  return (
    <>
      <div className="encabezado">
        <img src={logo} alt="Logo Gestoría del Automotor" className="logo" />
      </div>
      <div className="menu">
        <Button variant={tabla === "usuarios" ? "contained" : "outlined"} onClick={() => setTabla("usuarios")}>Usuarios</Button>
        <Button variant={tabla === "empleados" ? "contained" : "outlined"} onClick={() => setTabla("empleados")}>Empleados</Button>
        <Button variant={tabla === "vehiculos" ? "contained" : "outlined"} onClick={() => setTabla("vehiculos")}>Vehículos</Button>
        <Button variant={tabla === "tramites" ? "contained" : "outlined"} onClick={() => setTabla("tramites")}>Trámites</Button>
        <Button variant={tabla === "turnos" ? "contained" : "outlined"} onClick={() => setTabla("turnos")}>Turnos</Button>
        <Button variant={tabla === "pagos" ? "contained" : "outlined"} onClick={() => setTabla("pagos")}>Pagos</Button>
        <Button variant={tabla === "usuariostramites" ? "contained" : "outlined"} onClick={() => setTabla("usuariostramites")}>Usuarios y Trámites</Button>
      </div>

      {tabla === "usuarios" && <UsuariosList />}
      {tabla === "empleados" && <EmpleadosList />}
      {tabla === "vehiculos" && <VehiculosList />}
      {tabla === "tramites" && <TramitesList />}
      {tabla === "turnos" && <TurnosList />}
      {tabla === "pagos" && <PagosList />}
      {tabla === "usuariostramites" && <UsuariosTramitesList />}
    </>
  )
}
