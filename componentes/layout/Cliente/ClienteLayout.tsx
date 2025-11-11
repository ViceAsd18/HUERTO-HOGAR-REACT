import BarraNavegacion from "componentes/organismo/BarraNavegacion"

const ClienteLayout = ({children} : {children : React.ReactNode}) => {
    return (
        <div>
            <BarraNavegacion/>
            <main>
                {children}
            </main>
        </div>
    )
}

export default ClienteLayout