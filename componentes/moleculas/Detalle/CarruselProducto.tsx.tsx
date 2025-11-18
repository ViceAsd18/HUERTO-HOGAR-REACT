import {  Image } from "antd"
import MiniImagen from "componentes/atomos/DetalleProducto/MiniImagen"
import { useState } from "react"

interface Props {
    imagenes : string[]
}

const contenedorStyle : React.CSSProperties = {
    border : '2px solid green'
}

const imagenStyle : React.CSSProperties = {
    border : '2px solid red'
}

const contenedorMiniaturas : React.CSSProperties = {
    border : '2px solid blue',
}  

const CarruselProducto = ({imagenes} : Props) => {
    
    const [actual, setActual] = useState(0);

    const handleMiniClick = (index : number) => {
        setActual(index);
    }

    return (
        <div style={contenedorStyle}>
                <Image
                    src={imagenes[actual]}
                    preview={false}
                    style={imagenStyle}
                >
                </Image>


            <div style={contenedorMiniaturas}>
                {imagenes.map((img, index) => (
                    <MiniImagen
                        key={img}
                        src={img}
                        size={100}
                        onClick={() => handleMiniClick(index)}
                        style={{
                        border:
                            index === actual
                            ? "2px solid #52c41a"
                            : "2px solid transparent",
                        }}
                    />
                    ))}
            </div>
        </div>
    )
}

export default CarruselProducto