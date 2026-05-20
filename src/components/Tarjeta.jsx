/**
 * Componente Tarjeta
 * Muestra una tarjeta con información del producto
 */
//import './estilos.css'
function Tarjeta(props){
    return (
        <div>
            {/* Título con el nombre del producto */}
            <h3>{props.nombre}</h3>
            {/* Párrafo mostrando el precio en bolivianos */}
            <p>Precio: Bs{props.precio}</p>
        </div>
    )
}

export default Tarjeta;