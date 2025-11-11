import BtnLink from "componentes/atomos/BarraNavegacion/BtnLink"

const ButtonGrupoLinks = () => {
    return (
        <div>
            <BtnLink texto="Home" ruta="/"/>
            <BtnLink texto="Productos" ruta="/productos"/>
            <BtnLink texto="Nosotros" ruta="/nosotros"/>
            <BtnLink texto="Blogs" ruta="/blogs"/>
            <BtnLink texto="Contacto" ruta="/contacto"/>
        </div>
    )
}

export default ButtonGrupoLinks