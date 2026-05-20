import Saludo from "./components/Saludo";
import Expresion from "./components/Expresion";
import Condicional from "./components/Condicional";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Tarjeta from "./components/Tarjeta";
import Tarjeta2 from "./components/Tarjeta2";
import Tarjeta3 from "./components/Tarjeta3";
import Contador from "./components/Contador";
import FormularioUsuario from "./components/FormularioUsuario";
import Nombre from "./components/Nombre";
import HandleChange from "./components/HandleChange";

function App(){
  // Lista de productos que luego se renderiza de forma dinámica.
  const productos = [
        { id: 1, nombre: 'papas', precio: 40 },
        { id: 2, nombre: 'arroz', precio: 20 },
        { id: 3, nombre: 'carne', precio: 50 }
    ]
  return (
    <div>
      {/**
      Ejemplo de componentes comentados para que no se rendericen.
      <Saludo />
      <Expresion />
      <Condicional />
      */}
      {/** Encabezado de la página */}
      <Header />
      <Contador/>
      <FormularioUsuario/>
      <Nombre/>
      <HandleChange/>
      {/** Sección principal del contenido */}
      <Main />
      {/** Pie de página */}
      <Footer />
      {/** Tarjetas con props estáticas */}
      <Tarjeta nombre="Laptop" precio='50' />
      <Tarjeta nombre="Teclado" precio='20' />
      <Tarjeta nombre="Mouse" precio='100' />
      {/** Tarjeta con estado de disponibilidad */}
      <Tarjeta2 nombre='Monitor' precio='30' disponible={false} />
      {/** Renderizado de tarjetas a partir del arreglo productos */}
      {
        productos.map(producto =>(
          <Tarjeta3 
            key={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
          />
        ))
      }
      
    </div>
  )
}
export default App;