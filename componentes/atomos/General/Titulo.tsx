import { Typography } from "antd"
const { Title } = Typography

interface Props {
    children : React.ReactNode,
    style? : React.CSSProperties
}

const Titulo = ({children, style} : Props) => {
    return (
        <Title level={1} style={style}>
            {children}
        </Title>
    )
}

export default Titulo