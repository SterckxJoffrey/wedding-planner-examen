import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

function AddWedding() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', date: '', location: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/weddings', form)
      setSuccess('Mariage créé avec succès !')
      setTimeout(() => navigate('/weddings'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création')
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="card-title mb-4">Nouveau mariage</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nom des mariés</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Ex: Alice & Bob"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Date du mariage</label>
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Lieu</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Ex: Paris, Salle des Roses"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-danger">Créer</button>
                <Link to="/weddings" className="btn btn-outline-secondary">Annuler</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddWedding
