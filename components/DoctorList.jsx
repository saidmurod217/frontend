const { useState, useEffect, useMemo } = React;

function DoctorList({ query }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = async () => {
    setLoading(true); setError('');
    try {
      const data = await window.MedX.api.getJson(window.APP_CONFIG.DOCTORS_LIST_PATH, true);
      setDoctors(Array.isArray(data) ? data : (data?.content || []));
    } catch (e) {
      setError(`Failed to load doctors (${e.status || 'error'})`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const filtered = useMemo(() => {
    if (!query) return doctors;
    return doctors.filter((d) => [d?.name, d?.about].filter(Boolean).join(' ').toLowerCase().includes(query.toLowerCase()));
  }, [doctors, query]);

  return (
    <div>
      {error && <div className="message error">{error}</div>}
      {loading && <div className="hint">Loading...</div>}
      {!loading && (
        <div className="cards-grid">
          {filtered.map((d) => (
            <div key={d.id || d.name} className="list-item">
              <div className="li-title">{d.name}</div>
              <div className="li-sub">Exp: {d.experience} yrs | Rating: {d.rating}</div>
              <div className="li-desc">{d.about}</div>
              {Array.isArray(d.clinics) && d.clinics.length > 0 && (
                <div className="li-sub">Clinics: {d.clinics.map((c) => c.name).join(', ')}</div>
              )}
            </div>
          ))}
        </div>
      )}
      {!loading && filtered.length === 0 && <div className="hint">No doctors found.</div>}
    </div>
  );
}

window.MedX = window.MedX || {};
window.MedX.components = window.MedX.components || {};
window.MedX.components.DoctorList = DoctorList;


