import Icono from "componentes/atomos/General/Icono"
import { ShoppingCartOutlined } from "@ant-design/icons";
import Parrafo from "componentes/atomos/General/Parrafo";
import Subtitulo from "componentes/atomos/General/Subtitulo";

interface Props {
    icono: React.ReactElement<any>;    
    titulo : string;
    parrafo : string;
}

const contenedorStyle : React.CSSProperties = {
    backgroundColor: '#FFFFFF',
    borderRadius : 12,
    boxShadow : '0px 6px 12px rgba(0,0,0,0.08)',
    padding : "40px 30px",
    textAlign : 'center',
    display : 'flex',
    flexDirection : 'column',
    alignItems : 'center',
    maxWidth : 350,
}

const tituloStyle: React.CSSProperties = {
    fontSize: "1.3rem",
    marginBottom: 10,
    color : '#222'
};

const parrafoStyle: React.CSSProperties = {
    color: "rgba(0,0,0,0.7)",
    fontSize: "1rem",
    lineHeight: 1.5,
};



const InfoCard = ({icono, titulo, parrafo} : Props) => {
    return (
        <div style={contenedorStyle}>
            <Icono icon={icono} size={40} />
            <Subtitulo style={tituloStyle}>{titulo}</Subtitulo>
            <Parrafo style={parrafoStyle}>{parrafo}</Parrafo>
        </div>
    )
}

export default InfoCard;