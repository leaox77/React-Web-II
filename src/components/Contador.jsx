// el estado son datos que al cambiar hacen que
// react renderice el componente automitacmente

import { useState } from "react";

function Contador(){
    const [ contador, setContador ] = useState(100)

    return (
        <button onClick={()=> setContador(contador + 1)}>
            {/*
                button onclick={()= contador + 1} --> esto esta mal, porque no se modifica el estado directamente
            */}
            Click para sumar: contador: {contador}
        </button>
    )
}

export default Contador;