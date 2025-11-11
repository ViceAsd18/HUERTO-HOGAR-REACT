import { Image } from "antd";

const LogoHuerto = 'assets/logo-huerto-hogar.png';

const Logo = () => {
    return (
        <Image 
            width={150}
            src={LogoHuerto}
        ></Image>
    )
}

export default Logo