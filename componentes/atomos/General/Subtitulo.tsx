import { Typography } from "antd"
const { Title } = Typography

interface Props {
    children : React.ReactNode
    style? : React.CSSProperties
}

const SubtituloStyle: React.CSSProperties = {
    fontFamily : 'PlayFair Display, serif',
    fontSize : '2.5rem',
    color : '#8B4513',
    marginBottom : 40,
    fontWeight : 'bold',
}

const Subtitulo = ({children, style} : Props) => {
    return (
        <Title level={2} style={{...SubtituloStyle, ...style}}>
            {children}
        </Title>
    )
}

export default Subtitulo