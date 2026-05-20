import { useState } from "react";

function FormularioUsuario(){
    const [ formulario, setFormulario ] = useState({
        nombre: 'sdfjdj',
        email: '',
        edad: '',
    })

    // spread operator = ...una variable --> todo lo que ya estaba
    const handleChange = (evento) => {
        // evento es la accion de que algo cambie
        setFormulario({ ...formulario, [evento.target.name]: evento.target.value})
    }

    return (
        <div>
            <input name="nombre" value={formulario.nombre} onChange={handleChange} />
            <input name="email" value={formulario.email} onChange={handleChange} />
        </div>
    )
}

export default FormularioUsuario