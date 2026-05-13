function Tarjeta2({nombre, precio, disponible}){

    return (
        <div>
            {/* Nombre del producto */}
            <h3>{nombre}</h3>

            {/* Precio del producto en bolivianos */}
            <p>{precio} Bs</p>

            {/* Estado de disponibilidad del producto */}
            <p>{disponible ? 'en estock' : 'agotado'}</p>
        </div>
    )
}

export default Tarjeta2;