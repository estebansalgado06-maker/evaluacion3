import { useState } from "react";

const App = () => {

  //Variables
  const [nombre,setNombre] = useState("");
  const [monto,setMonto] = useState("");
  const [taza,setTaza] = useState("");
  const [plazo,setPlazo] = useState("");
  const [resultado,setResultado] = useState(null);
  const [estado,setEstado] = useState("");

  const calcular = (e) => {
    e.preventDefault();

    if(!nombre ||!monto || !taza || !plazo) {
      alert("Por favor, complete los campos")
      return;
    }

    const cuota = (monto + (monto * taza/100))/plazo

    let clasificacion;
    if(cuota > 250000) clasificacion = "Riesgo / Cuota alta"
    else if (cuota >= 99000 ) clasificacion = "Cuota moderada"
    else clasificacion ("cuota comoda")

    setResultado(cuota.toFixed(2))
    setEstado(clasificacion)
  }

  const limpiar = () => {
    setNombre("");
    setMonto("");
    setTaza("");
    setPlazo("");
    setResultado(null);
    setEstado("")
    }

  const obtenerColor = () => {
    if (estado === "Riesgo / Cuota alta") return "Danger";
    if (estado === "Cuota moderada") return "Warning";
    return "Secondary";
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card-shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Simulador de cuotas de credito</h3>

            <div className="card-body">
              <p className="text-center">Ingrese sus datos</p>
              <form onSubmit={calcular}>
                <div className="mb-3">
                  <label className="form-label">Nombre: </label>
                  <input className="form-control" type="text" value={nombre} 
                        onChange={(e) => setNombre(e.target.value)}  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Monto del prestamo: </label>
                  <input className="form-control" type="number" step={1000} value={monto}
                        onChange={(e) => setMonto(e.target.value)} />
                </div>

                <div className="mb-3">
                  <label className="form-label">Tasa de interés mensual (%): </label>
                  <input className="form-control" type="number" step={0.1} value={taza}
                        onChange={(e) => setTaza(e.target.value)}/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Plazo en meses: </label>
                  <input className="form-control" type="number" step={1} value={plazo}
                        onChange={(e) => setPlazo(e.target.value)}/>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">Calcular cuota mensual</button>
                </div>

                <div className="d-flex gap-2" onClick={limpiar}>
                  <button type="button" className="btn btn-secondary">Limpiar datos</button>
                </div>

              </form>

              {resultado && (
                <div className={`alert alert-${obtenerColor()} my-4`}>
                  <h5>Resultado</h5>

                  <p>
                    <strong>Nombre:</strong> {nombre}
                  </p>

                  <p>
                    <strong>Clasificación:</strong> {estado}
                  </p>

                </div>
              )

              }
            </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )

}

export default App