function Condicional(){
    const estadoLogueado = false
    const mensajes = 3

    //pregunta ? pasa algo : pasa este otro
    //3>2 ? console.log(3 es mayor a 2) : console.log(2 es mayor a 3)

    // condicion && lo que pasa si se cumple la condicion
    // 3 >2 && <p>3 es mayor a 2 </p> 

    return (
        <div>
            { estadoLogueado 
                ? <p>Bienvenido</p>
                : <p>Inicia sesion</p>
            }

            {mensajes > 0 && <p>tienes {mensajes} mensajes nuevos</p> }
        </div>
    )
}

export default Condicional;