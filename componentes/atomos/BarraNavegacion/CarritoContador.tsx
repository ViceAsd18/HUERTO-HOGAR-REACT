import { Button } from "antd"

const CarritoContador = ({contador} : {contador : number}) => {
    return (
        <Button type="link" style={{color : "#222"}}>Carrito ({contador})</Button>
    )
}

export default CarritoContador