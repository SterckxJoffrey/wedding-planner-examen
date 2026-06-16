import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function WeddingList() {
  const [weddings, setWeddings] = useState([])
  const [guestsByWedding, setGuestsByWedding] = useState({})
  const [vendorsByWedding, setVendorsByWedding] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchWeddings = async () => {
    try {
      const { data } = await api.get('/weddings')
      setWeddings(data)

      const guestsResults = await Promise.all(
        data.map(w => api.get(`/guests?weddingId=${w._id}`))
      )
      const vendorsResults = await Promise.all(
        data.map(w => api.get(`/vendors?weddingId=${w._id}`))
      )

      const guestsMap = {}
      const vendorsMap = {}
      data.forEach((w, i) => {
        guestsMap[w._id] = guestsResults[i].data
        vendorsMap[w._id] = vendorsResults[i].data
      })
      setGuestsByWedding(guestsMap)
      setVendorsByWedding(vendorsMap)
    } catch (err) {
      setError('Impossible de charger les mariages')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchWeddings() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce mariage ?')) return
    try {
      await api.delete(`/weddings/${id}`)
      setWeddings(weddings.filter(w => w._id !== id))
    } catch {
      alert('Erreur lors de la suppression')
    }
  }

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-danger" /></div>
  if (error) return <div className="alert alert-danger">{error}</div>

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Mes mariages</h2>
        <Link to="/weddings/new" className="btn btn-danger">+ Nouveau mariage</Link>
      </div>

      {weddings.length === 0 ? (
        <div className="alert alert-info">Aucun mariage enregistré. <Link to="/weddings/new">Créez le premier !</Link></div>
      ) : (
        <div className="row g-3">
          {weddings.map(wedding => {
            const guests = guestsByWedding[wedding._id] || []
            const vendors = vendorsByWedding[wedding._id] || []

            return (
              <div key={wedding._id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{wedding.name}</h5>
                    <p className="card-text text-muted mb-1">
                      <strong>Date :</strong> {new Date(wedding.date).toLocaleDateString('fr-FR')}
                    </p>
                    <p className="card-text text-muted mb-3">
                      <strong>Lieu :</strong> {wedding.location}
                    </p>

                    <h6 className="text-primary mb-1">Invités</h6>
                    {guests.length === 0 ? (
                      <p className="text-muted small fst-italic mb-2">Aucun invité pour l'instant</p>
                    ) : (
                      <ul className="list-unstyled mb-2">
                        {guests.map(g => (
                          <li key={g._id} className="small">• {g.name}</li>
                        ))}
                      </ul>
                    )}

                    <h6 className="text-success mb-1">Prestataires</h6>
                    {vendors.length === 0 ? (
                      <p className="text-muted small fst-italic mb-0">Aucun prestataire pour l'instant</p>
                    ) : (
                      <ul className="list-unstyled mb-0">
                        {vendors.map(v => (
                          <li key={v._id} className="small">• {v.name} <span className="text-muted">— {v.type}</span></li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="card-footer bg-transparent d-flex gap-2">
                    <Link
                      to={`/weddings/${wedding._id}/guests/new`}
                      className="btn btn-outline-primary btn-sm flex-fill"
                    >
                      + Invité
                    </Link>
                    <Link
                      to={`/weddings/${wedding._id}/vendors/new`}
                      className="btn btn-outline-success btn-sm flex-fill"
                    >
                      + Prestataire
                    </Link>
                    <button
                      onClick={() => handleDelete(wedding._id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default WeddingList
