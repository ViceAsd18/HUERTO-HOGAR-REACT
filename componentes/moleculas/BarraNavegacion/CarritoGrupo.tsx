import CarritoContador from "componentes/atomos/BarraNavegacion/CarritoContador"
import CarritoIcono from "componentes/atomos/BarraNavegacion/CarritoIcono"

const CarritoGrupo = () => {
    return (
        <div>
            <CarritoIcono />
            <CarritoContador contador={1}/>
        </div>
    )
}

export default CarritoGrupo