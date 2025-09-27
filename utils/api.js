(function () {
  window.MedX = window.MedX || {};
  var ns = window.MedX;

  function getAuthToken() {
    try { return localStorage.getItem('token') || ''; } catch { return ''; }
  }

  function setAuthToken(token) {
    try { localStorage.setItem('token', token); } catch {}
  }

  function buildUrl(path) {
    var base = String(window.APP_CONFIG.API_BASE_URL || '').replace(/\/$/, '');
    var p = String(path || '');
    return p.startsWith('http') ? p : base + (p.startsWith('/') ? '' : '/') + p;
  }

  async function requestJson(method, path, body, auth) {
    var url = buildUrl(path);
    var headers = { };
    if (method !== 'GET') headers['Content-Type'] = 'application/json';
    if (auth) headers['Authorization'] = 'Bearer ' + getAuthToken();
    var response = await fetch(url, {
      method: method,
      headers: headers,
      body: method === 'GET' ? undefined : JSON.stringify(body || {})
    });
    var text = await response.text();
    var data;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
    if (!response.ok) {
      var err = new Error('Request failed');
      err.status = response.status;
      err.data = data;
      err.url = url;
      throw err;
    }
    return data;
  }

  async function getJson(path, auth) { return requestJson('GET', path, null, !!auth); }
  async function postJson(path, body, auth) { return requestJson('POST', path, body, !!auth); }
  async function putJson(path, body, auth) { return requestJson('PUT', path, body, !!auth); }

  ns.api = { getAuthToken, setAuthToken, buildUrl, getJson, postJson, putJson };
})();


