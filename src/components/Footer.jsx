function Footer(){
    const sesion = true;
    return (
        <div>
            <footer>
                { sesion ? <h3>Cerrar sesion</h3> : <h3>Iniciar sesion</h3>}
                
            </footer>
        </div>
    )
}
export default Footer;