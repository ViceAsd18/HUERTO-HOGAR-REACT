import ClienteLayout from "./ClienteLayout"
import Hero from "componentes/organismo/Home/Hero"
import ProductosDestacados from "componentes/organismo/Home/ProductosDestacados"
import Informativa from "componentes/organismo/Home/Informativa"

const HomeLayout = () => {
    return (
        <ClienteLayout>
            <Hero/>
            <ProductosDestacados/>
            <Informativa/>
        </ClienteLayout>
    )
}

export default HomeLayout