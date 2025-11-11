import { Button } from "antd"
import { useNavigate } from "react-router"

interface Props {
    texto : string,
    ruta : string
}

const BtnLink = ({texto,ruta} : Props) => {
    
    const navigate = useNavigate();
    
    const handleClick = () => {
        navigate(ruta)
    }

    return (
        <Button type="link" style={{color : "#222"}} onClick={handleClick}>
            {texto}
        </Button>
    )
}

export default BtnLink