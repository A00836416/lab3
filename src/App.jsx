
import { useState } from 'react'
import './App.css'

function App() {
  const [formValues, setFormValues] = useState({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: '',
  })
  const [submittedValues, setSubmittedValues] = useState(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmittedValues(formValues)
    setHasSubmitted(true)
  }

  return (
    <div className="container">
      <div className="card">
        <h2 className="card-title">Formulario de Estudiante</h2>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-grid">
            <div className="field">
              <label htmlFor="matricula">Matrícula</label>
              <input
                id="matricula"
                name="matricula"
                type="text"
                className="input"
                placeholder="Ej. A01234567"
                value={formValues.matricula}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                className="input"
                placeholder="Ej. Alex"
                value={formValues.nombre}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="apellidos">Apellidos</label>
              <input
                id="apellidos"
                name="apellidos"
                type="text"
                className="input"
                placeholder="Ej. Pérez López"
                value={formValues.apellidos}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="edad">Edad</label>
              <input
                id="edad"
                name="edad"
                type="text"
                className="input"
                placeholder="Ej. 20"
                value={formValues.edad}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="universidad">Universidad</label>
              <input
                id="universidad"
                name="universidad"
                type="text"
                className="input"
                placeholder="Ej. Tec de Monterrey"
                value={formValues.universidad}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="carrera">Carrera</label>
              <input
                id="carrera"
                name="carrera"
                type="text"
                className="input"
                placeholder="Ej. ITC"
                value={formValues.carrera}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="actions">
            <button className="btn-primary" type="submit">Enviar</button>
          </div>
        </form>
      </div>

      {hasSubmitted && (
        <div className="card preview">
          <h3 className="card-subtitle">Datos capturados</h3>
          <p className="kv"><span className="k">Matrícula</span><span className="v">{submittedValues?.matricula || '—'}</span></p>
          <p className="kv"><span className="k">Nombre</span><span className="v">{submittedValues?.nombre || '—'}</span></p>
          <p className="kv"><span className="k">Apellidos</span><span className="v">{submittedValues?.apellidos || '—'}</span></p>
          <p className="kv"><span className="k">Edad</span><span className="v">{submittedValues?.edad || '—'}</span></p>
          <p className="kv"><span className="k">Universidad</span><span className="v">{submittedValues?.universidad || '—'}</span></p>
          <p className="kv"><span className="k">Carrera</span><span className="v">{submittedValues?.carrera || '—'}</span></p>
        </div>
      )}
    </div>
  )
}

export default App
