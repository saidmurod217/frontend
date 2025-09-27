const { useState } = React;

function ClinicDashboard() {
  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [weblink, setWeblink] = useState('');
  const [rating, setRating] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const saveClinic = async (e) => {
    e.preventDefault();
    setLoading(true); setMessage('');
    try {
      const payload = { name, about, address, phone, weblink, rating: rating ? Number(rating) : 0 };
      await window.MedX.api.postJson(window.APP_CONFIG.CLINIC_CREATE_OR_UPDATE_PATH, payload, true);
      setMessage('Clinic saved.');
    } catch (e) {
      setMessage(`Save failed (${e.status || 'error'})`);
    } finally { setLoading(false); }
  };

  const attachDoctor = async (e) => {
    e.preventDefault();
    if (!doctorId || !name) { setMessage('Provide doctorId and clinic name.'); return; }
    setLoading(true); setMessage('');
    try {
      const payload = { doctorId: Number(doctorId), clinicName: name };
      await window.MedX.api.postJson(window.APP_CONFIG.CLINIC_ATTACH_DOCTOR_PATH, payload, true);
      setMessage('Doctor attached to clinic.');
    } catch (e) {
      setMessage(`Attach failed (${e.status || 'error'})`);
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h1>Clinic Dashboard</h1>
      <form onSubmit={saveClinic} noValidate>
        <div className="field"><label htmlFor="cl_name">Name</label><input id="cl_name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Clinic name" /></div>
        <div className="field"><label htmlFor="cl_about">About</label><input id="cl_about" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="About clinic" /></div>
        <div className="field"><label htmlFor="cl_address">Address</label><input id="cl_address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" /></div>
        <div className="field"><label htmlFor="cl_phone">Phone</label><input id="cl_phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" /></div>
        <div className="field"><label htmlFor="cl_link">Website</label><input id="cl_link" value={weblink} onChange={(e) => setWeblink(e.target.value)} placeholder="Website" /></div>
        <div className="field"><label htmlFor="cl_rating">Rating</label><input id="cl_rating" type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="0" /></div>
        <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Create/Update Clinic'}</button>
      </form>

      <div className="hint">Attach existing doctor to this clinic:</div>
      <form onSubmit={attachDoctor} noValidate>
        <div className="field"><label htmlFor="cl_doc_id">Doctor ID</label><input id="cl_doc_id" type="number" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} placeholder="1" /></div>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Processing...' : 'Attach Doctor'}</button>
      </form>

      <div className="message">{message}</div>
    </div>
  );
}

window.MedX = window.MedX || {};
window.MedX.components = window.MedX.components || {};
window.MedX.components.ClinicDashboard = ClinicDashboard;


