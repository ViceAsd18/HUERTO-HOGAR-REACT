import ButtonGrupoLinks from "componentes/moleculas/BarraNavegacion/ButtonGrupoLinks"
import CarritoGrupo from "componentes/moleculas/BarraNavegacion/CarritoGrupo"
import Logo from "componentes/atomos/BarraNavegacion/Logo"

const contenedorStyle : React.CSSProperties = {
    display : 'flex',
    justifyContent : 'space-between',
    alignItems : 'center',
    padding : '10px 20px',
    backgroundColor : '#FFFFFF',
    borderBottom : '2px solid #E5E7EB',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
}

const BarraNavegacion = () => {
    return (
        <div style={contenedorStyle}>
            <Logo/>
            <ButtonGrupoLinks />
            <CarritoGrupo />
        </div>
    )
}

export default BarraNavegacion