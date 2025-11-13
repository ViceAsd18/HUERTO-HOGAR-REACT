import Titulo from "componentes/atomos/General/Titulo";
import Subtitulo from "componentes/atomos/General/Subtitulo";

interface Props {
    titulo: string;
    subtitulo: string;
}

const contenedorStyle : React.CSSProperties = {
    maxWidth : '1400px',
    textAlign : 'center',
}

const tituloStyle : React.CSSProperties = {
    color : '#FFFFFF',
    fontFamily : 'Playfair Display, serif',
    fontSize : 'calc(2em + 2vw)',
    fontWeight : 'bold',
    lineHeight : 1.2,
}

const subtituloStyle : React.CSSProperties = {
    fontFamily : 'Montserrat, sans-serif',
    fontSize : '1.5em',
    color : 'rgba(255, 255, 255, 0.7)',
    margin : 20
}

const BannerText = ({ titulo, subtitulo }: Props) => {
    return (
        <div style={contenedorStyle}>
            <Titulo style={tituloStyle}>{titulo}</Titulo>
            <Subtitulo style={subtituloStyle}>{subtitulo}</Subtitulo>
        </div>
    );
};

export default BannerText;
    