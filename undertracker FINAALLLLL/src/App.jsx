import { useState, useEffect } from 'react'

// Componente para la fila de la tabla
function FilaArtista({ artista, onEditar, onEliminar }) {
  const obtenerColorBadge = (plataforma) => {
    switch (plataforma) {
      case 'Spotify': return 'text-bg-success'
      case 'YouTube': return 'text-bg-danger'
      case 'Apple Music': return 'text-bg-dark'
      case 'SoundCloud': return 'text-bg-warning'
      default: return 'text-bg-secondary'
    }
  }

  return (
    <tr>
      <td className="fw-semibold text-start">{artista.nombre}</td>
      <td>{Number(artista.oyentes).toLocaleString('es-CL')}</td>
      <td>{artista.pais}</td>
      <td>
        <span className={`badge ${obtenerColorBadge(artista.plataforma)}`}>
          {artista.plataforma}
        </span>
      </td>
      <td>
        <button 
          className="btn btn-sm btn-outline-primary me-1"
          onClick={() => onEditar(artista.id)}
        >
          <i className="bi bi-pencil-square"></i>
        </button>
        <button 
          className="btn btn-sm btn-outline-danger"
          onClick={() => onEliminar(artista.id)}
        >
          <i className="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  )
}

// Componente principal
export default function App() {
  const [artistas, setArtistas] = useState([])
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState({
    nombre: '',
    oyentes: '',
    pais: '',
    plataforma: ''
  })

  // Cargar del localStorage al iniciar
  useEffect(() => {
    const datos = localStorage.getItem('artistas')
    if (datos) setArtistas(JSON.parse(datos))
  }, [])

  // Guardar en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem('artistas', JSON.stringify(artistas))
  }, [artistas])

  // Cargar artista para editar
  const manejarEditar = (id) => {
    const artista = artistas.find(a => a.id === id)
    if (artista) {
      setForm(artista)
      setEditandoId(id)
      document.getElementById('formulario').scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Eliminar artista
  const manejarEliminar = (id) => {
    if (confirm('¿Seguro que deseas eliminar?')) {
      setArtistas(artistas.filter(a => a.id !== id))
    }
  }

  // Enviar formulario (crear o editar)
  const manejarSubmit = (e) => {
    e.preventDefault()

    if (!form.nombre.trim() || !form.oyentes || !form.pais.trim() || !form.plataforma) {
      alert('Completa todos los campos')
      return
    }

    if (isNaN(form.oyentes) || form.oyentes <= 0) {
      alert('Los oyentes deben ser un número válido')
      return
    }

    if (editandoId) {
      // Editar
      setArtistas(artistas.map(a => 
        a.id === editandoId ? { ...form, id: editandoId } : a
      ))
      setEditandoId(null)
    } else {
      // Crear
      setArtistas([...artistas, { ...form, id: Date.now().toString() }])
    }

    setForm({ nombre: '', oyentes: '', pais: '', plataforma: '' })
  }

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const manejarCancelar = () => {
    setForm({ nombre: '', oyentes: '', pais: '', plataforma: '' })
    setEditandoId(null)
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container d-flex flex-column align-items-center justify-content-center py-2">
          <a className="navbar-brand d-flex align-items-center fs-3 mb-1" href="#">
            <i className="bi bi-soundwave me-2"></i> Under Tracker
          </a>
          <ul className="nav">
            <li className="nav-item">
              <a className="nav-link text-light px-3" href="#formulario">Registrar</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light px-3" href="#tabla">Ver Tabla</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Contenedor principal */}
      <div className="container py-5">
        {/* Formulario */}
        <div className="row justify-content-center mb-5" id="formulario">
          <div className="col-lg-4 col-md-6">
            <div className="card">
              <div className="card-header text-center py-3">
                <h5 className="mb-0">
                  <i className={`bi ${editandoId ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
                  {editandoId ? 'Editar Artista' : 'Registrar Artista'}
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={manejarSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Nombre del Artista</label>
                    <input
                      type="text"
                      className="form-control"
                      name="nombre"
                      placeholder="Ej: Fro!"
                      value={form.nombre}
                      onChange={manejarCambio}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Oyentes Mensuales</label>
                    <input
                      type="number"
                      className="form-control"
                      name="oyentes"
                      placeholder="Ej: 7500"
                      value={form.oyentes}
                      onChange={manejarCambio}
                      min="0"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">País de Origen</label>
                    <input
                      type="text"
                      className="form-control"
                      name="pais"
                      placeholder="Ej: Chile"
                      value={form.pais}
                      onChange={manejarCambio}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Plataforma</label>
                    <select
                      className="form-select"
                      name="plataforma"
                      value={form.plataforma}
                      onChange={manejarCambio}
                    >
                      <option value="">Selecciona una</option>
                      <option value="Spotify">Spotify</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Apple Music">Apple Music</option>
                      <option value="SoundCloud">SoundCloud</option>
                    </select>
                  </div>

                  <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-ut-primary">
                      <i className="bi bi-save me-1"></i>
                      {editandoId ? 'Actualizar' : 'Guardar'}
                    </button>
                    {editandoId && (
                      <button type="button" className="btn btn-outline-secondary" onClick={manejarCancelar}>
                        Cancelar
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="row justify-content-center" id="tabla">
          <div className="col-lg-8 col-md-10">
            <h5 className="text-center mb-3">
              <i className="bi bi-bar-chart-line me-2"></i>
              Artistas Registrados
            </h5>
            <div className="table-responsive shadow-sm rounded">
              <table className="table table-striped table-hover align-middle text-center mb-0 table-ut">
                <thead>
                  <tr>
                    <th>Artista</th>
                    <th>Oyentes</th>
                    <th>País</th>
                    <th>Plataforma</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {artistas.length > 0 ? (
                    artistas.map(artista => (
                      <FilaArtista
                        key={artista.id}
                        artista={artista}
                        onEditar={manejarEditar}
                        onEliminar={manejarEliminar}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-muted py-4">
                        No hay artistas registrados
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
