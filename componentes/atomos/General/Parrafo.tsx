import { Typography } from "antd";
const { Paragraph } = Typography;

interface Props {
    children: React.ReactNode;
    style?: React.CSSProperties;
}

const Parrafo = ({ children, style }: Props) => {
    return (
        <Paragraph style={style}>
            {children}
        </Paragraph>
    )
}

export default Parrafo;