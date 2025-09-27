const { useState } = React;

function DoctorDashboard() {
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');
  const [about, setAbout] = useState('');
  const [rating, setRating] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true); setMessage('');
    try {
      const payload = {
        name,
        experience: experience ? Number(experience) : 0,
        about,
        rating: rating ? Number(rating) : 0
      };
      await window.MedX.api.postJson(window.APP_CONFIG.DOCTOR_PROFILE_SAVE_PATH, payload, true);
      setMessage('Doctor profile saved.');
    } catch (e) {
      setMessage(`Save failed (${e.status || 'error'})`);
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h1>Doctor Dashboard</h1>
      <form onSubmit={saveProfile} noValidate>
        <div className="field">
          <label htmlFor="doc_name">Name</label>
          <input id="doc_name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Doctor name" />
        </div>
        <div className="field">
          <label htmlFor="doc_exp">Experience (years)</label>
          <input id="doc_exp" type="number" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="0" />
        </div>
        <div className="field">
          <label htmlFor="doc_about">About</label>
          <input id="doc_about" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Short bio" />
        </div>
        <div className="field">
          <label htmlFor="doc_rating">Rating</label>
          <input id="doc_rating" type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="0" />
        </div>
        <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Profile'}</button>
        <div className="message">{message}</div>
      </form>
    </div>
  );
}

window.MedX = window.MedX || {};
window.MedX.components = window.MedX.components || {};
window.MedX.components.DoctorDashboard = DoctorDashboard;


