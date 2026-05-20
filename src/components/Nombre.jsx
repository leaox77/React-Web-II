// hay un input donde tiene que escribir su nombre
// abajo hay una p, h1, h2 que dice "Hola {nombre}"

import { useState } from "react";

// si no hay nada es el input o si nombre no tiene nada muestra en la etiqueta p, h1, h2
// "ingresa tu nombre"

// y este valor en la etiqueta tiene que ser dinamico

function Nombre(){
    const [ nombre, setNombre] = useState('')

    return (
        <div>
            <input value={nombre} onChange={(evento)=> setNombre(evento.target.value)} />
            <p>{nombre ? `hola, ${nombre}` : "ingresa tu nombre"}</p>
        </div>
    )
}

export default Nombre;