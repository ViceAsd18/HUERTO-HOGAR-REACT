import TextGroup from "componentes/moleculas/General/TextGroup";
import InfoCard from "componentes/moleculas/General/InfoCard";

import { TeamOutlined } from "@ant-design/icons";
import { AppleOutlined } from "@ant-design/icons";
import { CloudSyncOutlined } from "@ant-design/icons";


const contenedorStyle: React.CSSProperties = {
    width: "100%",
    padding: "100px 0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 60,
};

const contenedorCards: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    gap: 50,
    flexWrap: "wrap",
    maxWidth: 1200,

};

const Informativa = () => {
    return (
        <section style={contenedorStyle}>
            <TextGroup
            titulo="Conectamos a las familias chilenas con el campo"
            parrafo="Nuestra misión es llevar la autenticidad y el sabor de los productos locales a tu hogar, 
            apoyando a los agricultores de Chile y promoviendo un estilo de vida saludable y sostenible."
            />

            <div style={contenedorCards}>
                <InfoCard 
                    icono={<AppleOutlined />}
                    titulo="100% Fresco"
                    parrafo="Cosechado y entregado en su punto óptimo de madurez"
                />

                <InfoCard 
                    icono={<CloudSyncOutlined />}
                    titulo="Sostenible"
                    parrafo="Prácticas agricolas que cuidan nuestro medio ambiente"
                />

                <InfoCard 
                    icono={<TeamOutlined />}
                    titulo="Apoyo Local"
                    parrafo="Comercio justo que beneficia a las comunidades agrícolas"
                />
            </div>
        </section>
    );
};

export default Informativa;
