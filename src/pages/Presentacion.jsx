import './Presentacion.css';

function Presentacion() {
  return (
    <div className="container">

      <div className="card">

        <h1 className="titulo">Universidad Politécnica de Atlacomulco</h1>

        <div className="info">
          <p><strong>Carrera:</strong> Ingeniería en Sistemas Computacionales</p>
          <p><strong>Materia:</strong> Programación Web</p>
          <p><strong>Unidad:</strong> Unidad 3</p>
          <p><strong>Alumno:</strong> Diego Martinez de Jesús</p>
          <p><strong>Matrícula:</strong> 2231100725</p>
        </div>

        <div className="fecha">
          <p>Fecha: 2026</p>
        </div>

      </div>

    </div>
  );
}

export default Presentacion;