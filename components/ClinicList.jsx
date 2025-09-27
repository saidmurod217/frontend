const { useState, useEffect, useMemo } = React;

function ClinicList({ query }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [clinics, setClinics] = useState([]);

  const loadAll = async () => {
    setLoading(true); setError('');
    try {
      const data = await window.MedX.api.getJson(window.APP_CONFIG.CLINICS_LIST_PATH, true);
      setClinics(Array.isArray(data) ? data : (data?.content || []));
    } catch (e) {
      setError(`Failed to load clinics (${e.status || 'error'})`);
    } finally { setLoading(false); }
  };

  const loadByName = async (name) => {
    setLoading(true); setError('');
    try {
      const path = window.APP_CONFIG.CLINIC_BY_NAME_PATH.replace('{name}', encodeURIComponent(name));
      const data = await window.MedX.api.getJson(path, true);
      const arr = Array.isArray(data) ? data : (data ? [data] : []);
      setClinics(arr);
    } catch (e) {
      setError(`Failed to search clinic (${e.status || 'error'})`);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadAll(); }, []);

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => { loadByName(query); }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const filtered = useMemo(() => {
    if (!query) return clinics;
    return clinics.filter((c) => [c?.name, c?.about].filter(Boolean).join(' ').toLowerCase().includes(query.toLowerCase()));
  }, [clinics, query]);

  return (
    <div>
      {error && <div className="message error">{error}</div>}
      {loading && <div className="hint">Loading...</div>}
      {!loading && (
        <div className="cards-grid">
          {filtered.map((c) => (
            <div key={c.id || c.name} className="list-item">
              <div className="li-title">{c.name}</div>
              <div className="li-sub">Rating: {c.rating}</div>
              <div className="li-desc">{c.about}</div>
              <div className="li-sub">{c.address} | {c.phone} | {c.weblink}</div>
              {Array.isArray(c.doctors) && c.doctors.length > 0 && (
                <div className="li-sub">Doctors: {c.doctors.map((d) => d.name).join(', ')}</div>
              )}
            </div>
          ))}
        </div>
      )}
      {!loading && filtered.length === 0 && <div className="hint">No clinics found.</div>}
    </div>
  );
}

window.MedX = window.MedX || {};
window.MedX.components = window.MedX.components || {};
window.MedX.components.ClinicList = ClinicList;


