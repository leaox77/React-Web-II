import { useState } from "react"
function HandleChange(){
    const [mensaje, setMensaje] = useState('');
    const handleClick = () => {
        setMensaje('boton presionado')
    }
    // handle con parametro 
    const handleColor = (color) => {
        setMensaje(`elegiste el color ${color}`)
    }
    return (
        <div>
            <button onClick={handleClick} >
                Presionar
            </button>

            <button onClick={()=> handleColor('rojo')} >Rojo</button>
            <button onClick={()=> handleColor('azul')} >Azul</button>

            <p>{mensaje}</p>
        </div>
    )
}

export default HandleChange;