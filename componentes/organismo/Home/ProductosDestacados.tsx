import Titulo from 'componentes/atomos/General/Titulo'
import Subtitulo from 'componentes/atomos/General/Subtitulo'
import CardProductoDestacado from 'componentes/moleculas/Home/ProductosDestacados/CardProductoDestacado'


const sectionStyle : React.CSSProperties = {
    backgroundColor: '#F7F7F7',
    padding : '60px 0 80px',
    textAlign: 'center',
    fontFamily : 'Montserrat, sans-serif',
    paddingTop : 110
}

const contenedorProductosStyle : React.CSSProperties = {
    display : 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap : 50,
    maxWidth : '100%',
    margin : '0 auto',

    
}

const tomate = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bbEBXfG_g6xvR5mr9-sT0vyT8jvpZMk8zE4uHX-qY2OU3oYeAaWzizYibRX4gWrxdboAgd-c_6nX1vuwFJtvtT-K7tcHEIuw2y5yk8IK4bwIrOCr0UR5Mh3ypN0ohaejDBfGXSaeRqOfLYwSwjyl1CkG7Bff_I6_jhlb4_EoAWTAttQGz_slnPyIbqI4i76QYVmbeOxgNB87B2WyQVdeUX8YrV_cvN8xC-l67rBMYEYUphnOwkfarmIkhcnPW9RycvtsKU5UXak'

const ProductosDestacados = () => {
    return (
        <section style={sectionStyle}>
            <Subtitulo>Productos Destacados</Subtitulo>
            <div style={contenedorProductosStyle}>
                <CardProductoDestacado imagenSrc={tomate} nombreProducto='Tomates limachinos' precioProducto='$1.990 / kg'/>
                <CardProductoDestacado imagenSrc={tomate} nombreProducto='Tomates limachinos' precioProducto='$1.990 / kg'/>
                <CardProductoDestacado imagenSrc={tomate} nombreProducto='Tomates limachinos' precioProducto='$1.990 / kg'/>
                <CardProductoDestacado imagenSrc={tomate} nombreProducto='Tomates limachinos' precioProducto='$1.990 / kg'/>
            </div>
        </section>
    )
}

export default ProductosDestacados;