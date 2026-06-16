import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import api from '../api/axios'

function AddVendor() {
  const { id: weddingId } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', type: '', contact: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/vendors', { ...form, weddingId })
      setSuccess('Prestataire ajouté avec succès !')
      setTimeout(() => navigate('/weddings'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'ajout')
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="card-title mb-4">Ajouter un prestataire</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nom</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Ex: Studio Photo Martin"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Type de prestation</label>
                <input
                  type="text"
                  name="type"
                  className="form-control"
                  placeholder="Ex: Photographe, Traiteur, DJ..."
                  value={form.type}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label">Contact (optionnel)</label>
                <input
                  type="text"
                  name="contact"
                  className="form-control"
                  placeholder="Ex: 06 12 34 56 78"
                  value={form.contact}
                  onChange={handleChange}
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">Ajouter</button>
                <Link to="/weddings" className="btn btn-outline-secondary">Annuler</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddVendor
