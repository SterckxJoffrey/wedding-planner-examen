import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import api from '../api/axios'

function AddGuest() {
  const { id: weddingId } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/guests', { name, weddingId })
      setSuccess('Invité ajouté avec succès !')
      setTimeout(() => navigate('/weddings'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout")
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="card-title mb-4">Ajouter un invité</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label">Nom de l'invité</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ex: Jean Dupont"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Ajouter</button>
                <Link to="/weddings" className="btn btn-outline-secondary">Annuler</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddGuest
