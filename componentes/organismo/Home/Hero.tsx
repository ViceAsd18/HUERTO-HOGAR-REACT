import { Row, Col } from "antd";
import BannerText from "componentes/moleculas/General/BannerText";
import HeroButtonsGroup from "componentes/moleculas/Home/Hero/HeroButtonGroup";

const ImgBg = "assets/home/banner-home.jpg"

const contenedorStyle : React.CSSProperties = {
    width: "100%",
    minHeight : 500,
    height : '70vh',
    borderRadius : 12,
    position : 'relative',
    overflow : 'hidden',
    backgroundImage: `url(${ImgBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display : 'flex', 
    alignItems : 'center',
    justifyContent : 'flex-start',
}

const overlayStyle : React.CSSProperties = {
    position: 'absolute',
    top : 0,
    left : 0,
    width : '100%',
    height : '100%',
    backgroundColor : 'rgba(0, 0, 0, 0.5)',
}

const contenidoStlye : React.CSSProperties = {
    position : 'absolute',
    top : 0,
    left : 0,
    width : '100%',
    height : '100%',
    display : 'flex',
    flexDirection : 'column',
    justifyContent : 'center',
    alignItems : 'center',
    padding : '0 24px',
    zIndex : 2,

}

const Hero = () => {
    return (
        <section>
            <div style={contenedorStyle}>
                <div style={overlayStyle}>
                    <div style={contenidoStlye}>
                        <BannerText
                            titulo="Descubre la frescura del campo con HuertoHogar"
                            subtitulo="Productos frescos y sostenibles directamente del campo chileno a tu mesa."
                        />
                        <HeroButtonsGroup />

                    </div>
                </div>    
            </div>
        </section>
    );
};

export default Hero;    
