const { useState } = React;

function TextInput({ id, label, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} required />
    </div>
  );
}

function Select({ id, label, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} required>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

function getAuthToken() {
  try { return localStorage.getItem('token') || ''; } catch { return ''; }
}

function setAuthToken(token) {
  try { localStorage.setItem('token', token); } catch {}
}

function buildUrl(path) {
  const base = String(window.APP_CONFIG.API_BASE_URL || '').replace(/\/$/, '');
  const p = String(path || '');
  return p.startsWith('http') ? p : `${base}${p.startsWith('/') ? '' : '/'}${p}`;
}

async function postJson(path, body, auth = false) {
  const url = buildUrl(path);
  const headers = { 'Content-Type': 'application/json' };
  if (auth) { headers['Authorization'] = `Bearer ${getAuthToken()}`; }
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!response.ok) {
    const err = new Error('Request failed');
    err.status = response.status;
    err.data = data;
    err.url = url;
    throw err;
  }
  return data;
}

async function getJson(path, auth = false) {
  const url = buildUrl(path);
  const headers = {};
  if (auth) { headers['Authorization'] = `Bearer ${getAuthToken()}`; }
  const response = await fetch(url, { method: 'GET', headers });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!response.ok) {
    const err = new Error('Request failed');
    err.status = response.status;
    err.data = data;
    err.url = url;
    throw err;
  }
  return data;
}

async function putJson(path, body, auth = false) {
  const url = buildUrl(path);
  const headers = { 'Content-Type': 'application/json' };
  if (auth) { headers['Authorization'] = `Bearer ${getAuthToken()}`; }
  const response = await fetch(url, {
    method: 'PUT',
    headers,
    body: JSON.stringify(body)
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!response.ok) {
    const err = new Error('Request failed');
    err.status = response.status;
    err.data = data;
    err.url = url;
    throw err;
  }
  return data;
}

function Login({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setResponse(null);
    try {
      const payload = { username, password };
      const data = await postJson(window.APP_CONFIG.LOGIN_PATH, payload);
      setMessage('Login successful.');
      setResponse(data);
      // Save token if present
      const token = data?.token || data?.accessToken || data?.jwt;
      if (token) setAuthToken(token);
      const role = (data?.role || data?.user?.role || data?.roles?.[0] || data?.authorities?.[0] || '').toString().toUpperCase();
      try { if (role) localStorage.setItem('role', role); } catch {}
      onSuccess?.(data);
    } catch (err) {
      setMessage(`Login failed (${err.status || 'error'})`);
      setResponse(err.data || null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <TextInput id="login_username" label="Username" value={username} onChange={setUsername} placeholder="Enter username" />
      <TextInput id="login_password" label="Password" type="password" value={password} onChange={setPassword} placeholder="Enter password" />
      <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      <div className={`message ${response && !message.includes('successful') ? 'error' : message ? 'success' : ''}`}>{message}</div>
      {response !== null && (
        <pre className="response">{JSON.stringify(response, null, 2)}</pre>
      )}
    </form>
  );
}

function Signup({ onSuccess }) {
  const [username, setUsername] = useState('');
  
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('DOCTOR');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setResponse(null);
    try {
      const payload = { username, password, email, phone, role };
      const data = await postJson(window.APP_CONFIG.REGISTER_PATH, payload);
      setMessage('Signup successful.');
      setResponse(data);
      const token = data?.token || data?.accessToken || data?.jwt;
      if (token) setAuthToken(token);
      onSuccess?.(data);
    } catch (err) {
      setMessage(`Signup failed (${err.status || 'error'})`);
      setResponse(err.data || null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <TextInput id="su_username" label="Username" value={username} onChange={setUsername} placeholder="Enter username" />
      <TextInput id="su_password" label="Password" type="password" value={password} onChange={setPassword} placeholder="Create password" />
      <TextInput id="su_email" label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <TextInput id="su_phone" label="Phone" type="tel" value={phone} onChange={setPhone} placeholder="+1 555 123 4567" />
      <Select id="su_role" label="Role" value={role} onChange={setRole} options={[ 'DOCTOR', 'USER', 'CLINIC', 'ADMIN' ]} />
      <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
      <div className={`message ${response && !message.includes('successful') ? 'error' : message ? 'success' : ''}`}>{message}</div>
      {response !== null && (
        <pre className="response">{JSON.stringify(response, null, 2)}</pre>
      )}
      <div className="hint">Payload matches: {`{ "username", "password", "email", "phone", "role" }`}</div>
    </form>
  );
}

function Profile() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [age, setAge] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState(null);

  // No GET endpoint provided; keep form empty or prefill if you later add one

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const payload = { name, surname, age: age ? Number(age) : null };
      // Backend uses same POST endpoint for create/update
      const data = await postJson(window.APP_CONFIG.PROFILE_SAVE_PATH, payload, true);
      setMessage('Profile saved.');
      setResponse(data);
    } catch (err) {
      setMessage(`Save failed (${err.status || 'error'}) at ${err.url || ''}`);
      setResponse(err.data || null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <TextInput id="pf_name" label="Name" value={name} onChange={setName} placeholder="Enter name" />
      <TextInput id="pf_surname" label="Surname" value={surname} onChange={setSurname} placeholder="Enter surname" />
      <TextInput id="pf_age" label="Age" type="number" value={age} onChange={setAge} placeholder="Enter age" />
      <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Profile'}</button>
      <div className={`message ${response && !message.includes('saved') ? 'error' : message ? 'success' : ''}`}>{message}</div>
      {response !== null && (
        <pre className="response">{JSON.stringify(response, null, 2)}</pre>
      )}
      <div className="hint">This form manages fields: name, surname, age. User details come from JWT.</div>
    </form>
  );
}

function navigate(hash) {
  if (location.hash !== hash) location.hash = hash;
}

function useHashRoute() {
  const [route, setRoute] = useState(() => {
    const initial = location.hash.replace('#', '');
    if (initial) return initial;
    const token = getAuthToken();
    if (!token) return '/login';
    let role = '';
    try { role = (localStorage.getItem('role') || '').toUpperCase(); } catch {}
    if (role === 'USER') return '/user';
    if (role === 'DOCTOR') return '/doctor';
    if (role === 'CLINIC') return '/clinic';
    return '/profile';
  });
  React.useEffect(() => {
    const onHash = () => setRoute(location.hash.replace('#', '') || '/login');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return [route, (r) => navigate(`#${r}`)];
}

function Navbar({ isAuthed, go }) {
  const initials = 'PR';
  let role = '';
  try { role = (localStorage.getItem('role') || '').toUpperCase(); } catch {}
  
  const handleLogout = () => {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    } catch {}
    go('/login');
  };
  
  return (
    <div className="navbar">
      <div className="brand">MedX</div>
      <div className="nav-actions">
        {!isAuthed ? (
          <>
        <button className="link-btn" onClick={() => go('/login')}>Login</button>
        <button className="link-btn" onClick={() => go('/signup')}>Sign Up</button>
          </>
        ) : (
          <>
            {role === 'USER' && (
              <button className="link-btn" onClick={() => go('/user')}>User</button>
            )}
            {role === 'DOCTOR' && (
              <button className="link-btn" onClick={() => go('/doctor')}>Doctor</button>
            )}
            {role === 'CLINIC' && (
              <button className="link-btn" onClick={() => go('/clinic')}>Clinic</button>
            )}
            <button className="link-btn" onClick={() => go('/profile')}>Profile</button>
            <button className="link-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}

function UserSearch() {
  const [tab, setTab] = useState('DOCTORS');
  const [query, setQuery] = useState('');
  const DoctorList = (window.MedX && window.MedX.components && window.MedX.components.DoctorList) || (() => null);
  const ClinicList = (window.MedX && window.MedX.components && window.MedX.components.ClinicList) || (() => null);
  return (
    <div>
      <div className="field">
        <label htmlFor="search_input">Search</label>
        <input id="search_input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctors or clinics" />
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button className={`btn ${tab === 'DOCTORS' ? 'primary' : ''}`} onClick={() => setTab('DOCTORS')}>Doctors</button>
        <button className={`btn ${tab === 'CLINICS' ? 'primary' : ''}`} onClick={() => setTab('CLINICS')}>Clinics</button>
      </div>
      {tab === 'DOCTORS' ? <DoctorList query={query} /> : <ClinicList query={query} />}
    </div>
  );
}

function App() {
  const [route, go] = useHashRoute();
  const isAuthed = !!getAuthToken();
  const handleAuthed = () => {
    let role = '';
    try { role = (localStorage.getItem('role') || '').toUpperCase(); } catch {}
    if (role === 'USER') return go('/user');
    if (role === 'DOCTOR') return go('/doctor');
    if (role === 'CLINIC') return go('/clinic');
    return go('/profile');
  };
  const page = route.startsWith('/') ? route : `/${route}`;
  return (
    <div className="container">
      <Navbar isAuthed={isAuthed} go={go} />
      <section className="card">
        {page === '/login' && <Login onSuccess={handleAuthed} />}
        {page === '/signup' && <Signup onSuccess={handleAuthed} />}
        {page === '/profile' && <Profile />}
        {page === '/user' && <UserSearch />}
        {page === '/doctor' && ((window.MedX?.components?.DoctorDashboard) ? React.createElement(window.MedX.components.DoctorDashboard, {}) : null)}
        {page === '/clinic' && ((window.MedX?.components?.ClinicDashboard) ? React.createElement(window.MedX.components.ClinicDashboard, {}) : null)}
      </section>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);



