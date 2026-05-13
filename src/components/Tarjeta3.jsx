// Componente Tarjeta3.
// Recibe los datos de nombre y precio a través de props.
function Tarjeta3({nombre, precio}){

    return (
        // Contenedor principal del componente.
        <div>
            {/*Muestra el nombre recibido por props.*/}
            <h3>{nombre}</h3>
            {/*Muestra el precio recibido por props.*/}
            <p>{precio}</p>
        </div>
    )
}

// Exporta el componente para poder reutilizarlo en otros archivos.
export default Tarjeta3;