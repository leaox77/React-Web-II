function Expresion(){
    const nombre = "Pedro"
    const edad = 21
    const ahora = new Date().toLocaleTimeString

    return (
        <div>
            <h1>hola, {nombre}</h1>

            <p>tu edad es {edad}, y al anio tendras {edad + 1}</p>

            <ul>

                {['manzana', 'banana', 'pera'].map(fruta => (
                    <li key={fruta}>{fruta}</li>
                ))}
            </ul>
        </div>
    )
}

export default Expresion;