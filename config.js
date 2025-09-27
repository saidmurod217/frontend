(function () {
  // Adjust to match your Spring Boot server
  var API_BASE_URL = 'http://localhost:8080';
  var LOGIN_PATH = '/api/v1/auth/login';
  var REGISTER_PATH = '/api/v1/auth/register';
  // Profile endpoint (same endpoint for create/update via POST)
  var PROFILE_SAVE_PATH = '/api/v1/profile'; // POST { name, surname, age }
  // Search/list endpoints
  var DOCTORS_LIST_PATH = '/api/v1/doctor'; // GET -> array of doctors
  var CLINICS_LIST_PATH = '/api/v1/clinics'; // GET -> array of clinics
  var CLINIC_BY_NAME_PATH = '/api/v1/clinics/{name}'; // GET -> single clinic by {name}
  // Doctor/Clinic management endpoints
  var DOCTOR_PROFILE_SAVE_PATH = '/api/v1/doctor/profile'; // POST { name, experience, about, rating }
  var CLINIC_CREATE_OR_UPDATE_PATH = '/api/v1/clinics/create'; // POST clinic payload
  var CLINIC_ATTACH_DOCTOR_PATH = '/api/v1/clinics/doctorToClinic'; // POST { doctorId, clinicName }

  window.APP_CONFIG = {
    API_BASE_URL: API_BASE_URL,
    LOGIN_PATH: LOGIN_PATH,
    REGISTER_PATH: REGISTER_PATH,
    PROFILE_SAVE_PATH: PROFILE_SAVE_PATH,
    DOCTORS_LIST_PATH: DOCTORS_LIST_PATH,
    CLINICS_LIST_PATH: CLINICS_LIST_PATH,
    CLINIC_BY_NAME_PATH: CLINIC_BY_NAME_PATH,
    DOCTOR_PROFILE_SAVE_PATH: DOCTOR_PROFILE_SAVE_PATH,
    CLINIC_CREATE_OR_UPDATE_PATH: CLINIC_CREATE_OR_UPDATE_PATH,
    CLINIC_ATTACH_DOCTOR_PATH: CLINIC_ATTACH_DOCTOR_PATH
  };
})();





