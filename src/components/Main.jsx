function Main() {
    var lista = ['Ropa', 'Juegos', 'Figuritas']
    return (
        <div>
            <h2>Lista de compras</h2>
            <ul>
                {lista.map(item =>(
                    <li key={item} >{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default Main;