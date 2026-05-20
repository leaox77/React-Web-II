// Componente Tarjeta3.
// Recibe los datos de nombre y precio a través de props.
import './estilosTarjeta.css'
function Tarjeta3({nombre, precio}){

    return (
        // Contenedor principal del componente.
        <div className='caja'>
            {/*Muestra el nombre recibido por props.*/}
            <h3 className='titulo'>{nombre}</h3>
            {/*Muestra el precio recibido por props.*/}
            <p className='precio'>{precio}</p>
        </div>
    )
}

// Exporta el componente para poder reutilizarlo en otros archivos.
export default Tarjeta3;