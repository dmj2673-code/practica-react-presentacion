import './Presentacion.css';
import Datos from '../components/Datos/Datos';

function Presentacion() {
  return (
    <div className="container">
      <div className="card">

        <h1 className="titulo">
          Universidad Politécnica de Atlacomulco
        </h1>

        <Datos texto="Ingeniería en Sistemas Computacionales" />
        <Datos texto="Programación Web" />
        <Datos texto="Citlali Mondragón García" />
        <Datos texto="Unidad 3: Programación del lado del cliente" />

        <p className="fecha">
          Atlacomulco, México. 21 de Febrero del 2026
        </p>

      </div>
    </div>
  );
}

export default Presentacion;