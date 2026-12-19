/* Load OFU's display selection behavior only on OFU routes. */
(() => {
  const depot = '/MNS10.github.io./';
  const base = location.pathname.startsWith(depot) ? depot : '/';
  const route = location.pathname.slice(base.length);
  if (route !== 'branchsites/College/OFU.html' && !/^(branchsites\/SWT-Community\/|branchsites\/College\/OFU\/)/.test(route)) return;
  if (document.getElementById('ofu-display-selection-script')) return;
  const script = document.createElement('script');
  script.id = 'ofu-display-selection-script';
  script.src = base + 'ofu-display-selection.js';
  script.async = false;
  (document.head || document.documentElement).appendChild(script);
})();

/*********************************
 * Firebase Config
 *********************************/
const firebaseConfig = {
  apiKey: "AIzaSyC7IVEEzzmV1n-BmQlyqf16DGZbFE4rl5Y",
  authDomain: "swt-community.firebaseapp.com",
  projectId: "swt-community",
  storageBucket: "swt-community.firebasestorage.app",
  messagingSenderId: "793456550808",
  appId: "1:793456550808:web:9cd86581b8764d42c541ed",
  measurementId: "G-JC62BSQ9JR"
};

/*********************************
 * Initialize Firebase (COMPAT)
 *********************************/
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();
const redirectAfterLogin = new URLSearchParams(window.location.search).get("redirect");

function getPostLoginUrl() {
  if (!redirectAfterLogin) return "index.html";
  if (!redirectAfterLogin.startsWith("/")) return "index.html";
  return `${window.location.origin}${redirectAfterLogin}`;
}

/*********************************
 * Auth Persistence
 *********************************/
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

/*********************************
 * Global User
 *********************************/
let currentUser = null;

/*********************************
 * Auth State Listener
 *********************************/
auth.onAuthStateChanged((user) => {
  currentUser = user;
  updateNavigation(user);
  console.log(user ? "✅ Logged in: " + user.email : "❌ Not logged in");
});

/*********************************
 * Update Navbar
 *********************************/
function updateNavigation(user) {
  const loginLink = document.getElementById("loginNavLink");
  const logoutBtn = document.getElementById("logoutNavBtn");
  const profileLink = document.getElementById("profileNavLink");

  if (user) {
    if (loginLink) loginLink.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
    if (profileLink) profileLink.style.display = "inline-block";
  } else {
    if (loginLink) loginLink.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (profileLink) profileLink.style.display = "none";
  }
}

/*********************************
 * Email Login
 *********************************/
async function loginWithEmail(email, password) {
  return auth.signInWithEmailAndPassword(email, password);
}

/*********************************
 * Register
 *********************************/
async function registerWithEmail(name, email, password) {
  const cred = await auth.createUserWithEmailAndPassword(email, password);

  await cred.user.updateProfile({ displayName: name });

  await db.collection("users").doc(cred.user.uid).set({
    uid: cred.user.uid,
    name,
    email,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  return cred.user;
}

/*********************************
 * Google Login (Redirect)
 *********************************/
async function signInWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  try {
    const result = await auth.signInWithPopup(provider);
    return result.user;
  } catch (err) {
    // Fallback for popup blockers or unsupported popup environments.
    const code = err?.code || "";
    if (code === "auth/popup-blocked" || code === "auth/cancelled-popup-request" || code === "auth/popup-closed-by-user") {
      await auth.signInWithRedirect(provider);
      return null;
    }
    throw err;
  }
}

async function ensureUserDoc(user) {
  if (!user) return;
  const doc = await db.collection("users").doc(user.uid).get();
  if (!doc.exists) {
    await db.collection("users").doc(user.uid).set({
      uid: user.uid,
      name: user.displayName || (user.email ? user.email.split("@")[0] : "User"),
      email: user.email || "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }
}

/*********************************
 * Handle Redirect Result
 *********************************/
auth.getRedirectResult().then(async (result) => {
  if (!result || !result.user) return;
  await ensureUserDoc(result.user);
  window.location.href = getPostLoginUrl();
}).catch((err) => {
  console.error(err);
  alert(err.message);
});

/*********************************
 * Logout
 *********************************/
async function logout() {
  await auth.signOut();
  window.location.href = "login.html";
}

/*********************************
 * Helpers
 *********************************/
function isAuthenticated() {
  return !!auth.currentUser;
}

function getCurrentUser() {
  return auth.currentUser;
}

/*********************************
 * Login Form
 *********************************/
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = loginForm.loginEmail.value.trim();
    const password = loginForm.loginPassword.value;

    try {
      await loginWithEmail(email, password);
      window.location.href = getPostLoginUrl();
    } catch (err) {
      alert(err.message);
    }
  });
}

/*********************************
 * Google Button
 *********************************/
const googleBtn = document.getElementById("googleSignInBtn");
if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    try {
      const user = await signInWithGoogle();
      if (user) {
        await ensureUserDoc(user);
        window.location.href = getPostLoginUrl();
      }
    } catch (err) {
      alert(err.message);
    }
  });
}

const googleSignUpBtn = document.getElementById("googleSignUpBtn");
if (googleSignUpBtn) {
  googleSignUpBtn.addEventListener("click", async () => {
    try {
      const user = await signInWithGoogle();
      if (user) {
        await ensureUserDoc(user);
        window.location.href = getPostLoginUrl();
      }
    } catch (err) {
      alert(err.message);
    }
  });
}

/*********************************
 * Logout Button
 *********************************/
const logoutBtn = document.getElementById("logoutNavBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", logout);
}

/* OFU XP hooks. Does nothing while the XP flag in ofu-progression.json is off. */
(function () {
  try {
    var s = document.currentScript;
    if (!s || !s.src) return;
    var x = document.createElement("script");
    x.src = s.src.replace(/branchsites\/SWT-Community\/js\/auth\.js.*$/, "") + "ofu-xp-hooks.js?v=" + Date.now();
    document.head.appendChild(x);
  } catch (e) {}
})();

/* Load the appearance-only certificate presentation on OFU course quiz routes. */
(() => {
  const source = document.currentScript;
  if (!source?.src) return;
  const site = new URL('../', source.src);
  if (location.origin !== site.origin || !location.pathname.startsWith(site.pathname)) return;
  const route = location.pathname.slice(site.pathname.length);
  const identified = new Set([
    "Learn/Courses/API_Gravity_and_Specific_Gravity/Quiz/Quiz.html",
    "Learn/Courses/API_K-Factor_Correction/Quiz/Quiz.html",
    "Learn/Courses/Acidizing_Basics/Quiz/Quiz.html",
    "Learn/Courses/Artificial_Lift_Methods_Overview/Quiz/Quiz.html",
    "Learn/Courses/BSW_and_Water_Cut/Quiz/Quiz.html",
    "Learn/Courses/Barton_Recorder_Basics/Quiz/Quiz.html",
    "Learn/Courses/Basic_OilField_Calculations/Quiz/Quiz.html",
    "Learn/Courses/Butterfly_Globe_and_Check_Valves/Quiz/Quiz.html",
    "Learn/Courses/Casing_and_Well_Construction_Basics/Quiz/Quiz.html",
    "Learn/Courses/Centrifugal_Pump/Quiz/Quiz.html",
    "Learn/Courses/Chemicals_and_Pumps/Quiz/Quiz.html",
    "Learn/Courses/Choke_Sizing_and_Flow/Quiz/Quiz.html",
    "Learn/Courses/Choke_Types_Basics/Quiz/Quiz.html",
    "Learn/Courses/Christmas_Tree_Valves_and_Their_Roles/Quiz/Quiz.html",
    "Learn/Courses/Coflexip_Hose/Quiz/Quiz.html",
    "Learn/Courses/Completion_Components_Basics/Quiz/Quiz.html",
    "Learn/Courses/Compressor/Quiz/Quiz.html",
    "Learn/Courses/Control_Valve_Basics/Quiz/Quiz.html",
    "Learn/Courses/Corlios_Gas_Meter/Quiz/Quiz.html",
    "Learn/Courses/Corrosion_and_Erosion_Basics/Quiz/Quiz.html",
    "Learn/Courses/Crude_Oil_Properties_Basics/Quiz/Quiz.html",
    "Learn/Courses/DAS_Course_Level1/Quiz/Quiz.html",
    "Learn/Courses/Debris_Catcher_and_Strainer_Basics/Quiz/Quiz.html",
    "Learn/Courses/Decline_Curve_Analysis_Basics/Quiz/Quiz.html",
    "Learn/Courses/Diesel_Tank/Quiz/Quiz.html",
    "Learn/Courses/DiverterManifold/Quiz/Quiz.html",
    "Learn/Courses/Downhole_Gauges_and_Memory_Recorders_Basics/Quiz/Quiz.html",
    "Learn/Courses/Drawdown_Test_Basics/Quiz/Quiz.html",
    "Learn/Courses/Drilling_Rig_Components_Overview/Quiz/Quiz.html",
    "Learn/Courses/Drillstem_Testing_Basics/Quiz/Quiz.html",
    "Learn/Courses/ESD/Quiz/Quiz.html",
    "Learn/Courses/ESD_valve/Quiz/Quiz.html",
    "Learn/Courses/Electrical_and_Instrumentation/Quiz/Quiz.html",
    "Learn/Courses/Emergency_ShutDown_Panel/Quiz/Quiz.html",
    "Learn/Courses/Environmentally_Friendly_Well_Testing_Basics/Quiz/Quiz.html",
    "Learn/Courses/Eruption_Manifold/Quiz/Quiz.html",
    "Learn/Courses/Estimate_of_Shrinkage_Factor/Quiz/Quiz.html",
    "Learn/Courses/Field_Specialist_L1/Quiz/Quiz.html",
    "Learn/Courses/Flanges_Basics/Quiz/Quiz.html",
    "Learn/Courses/Flare_System_Basics/Quiz/Quiz.html",
    "Learn/Courses/Flow_Meter_Types_Overview/Quiz/Quiz.html",
    "Learn/Courses/Flow_Regimes_in_Well_Testing/Quiz/Quiz.html",
    "Learn/Courses/Flowing_Bottomhole_Pressure_from_Wellhead_Concept_Basics/Quiz/Quiz.html",
    "Learn/Courses/Foaming_Hydrates_and_Emulsion/Quiz/Quiz.html",
    "Learn/Courses/Gas_Lift_Basics/Quiz/Quiz.html",
    "Learn/Courses/Gas_Oil_Ratio/Quiz/Quiz.html",
    "Learn/Courses/Gas_Rate_Through_Chokes/Quiz/Quiz.html",
    "Learn/Courses/Gas_Specific_Gravity_Basics/Quiz/Quiz.html",
    "Learn/Courses/Gas_Well_Deliverability_Testing_Basics/Quiz/Quiz.html",
    "Learn/Courses/Gauge_and_Surge_Tank_Operation/Quiz/Quiz.html",
    "Learn/Courses/General_Well_Test_Calculations/Quiz/Quiz.html",
    "Learn/Courses/Glycol_Dehydration_Basics/Quiz/Quiz.html",
    "Learn/Courses/H2S_Awareness/Quiz/Quiz.html",
    "Learn/Courses/H2S_Heat_Radiation_and_Noise_Safety/Quiz/Quiz.html",
    "Learn/Courses/H2S_Night_Manifold_Safety/Quiz/Quiz.html",
    "Learn/Courses/H2S_sweetening_unit/Quiz/Quiz.html",
    "Learn/Courses/Hazardous_Areas_and_Safe_Distances/Quiz/Quiz.html",
    "Learn/Courses/Heat_Exchanger_Basics/Quiz/Quiz.html",
    "Learn/Courses/Heater/Quiz/Quiz.html",
    "Learn/Courses/Hi_Lo_Pilots_and_the_POM_Rule/Quiz/Quiz.html",
    "Learn/Courses/High_Press_Strainer/Quiz/Quiz.html",
    "Learn/Courses/Hydrates_Safety_Basics/Quiz/Quiz.html",
    "Learn/Courses/Hydraulic_Fracturing_Basics/Quiz/Quiz.html",
    "Learn/Courses/Hydrogen_Colors_Basics/Quiz/Quiz.html",
    "Learn/Courses/Ignition_Sources_and_Static_Electricity_Basics/Quiz/Quiz.html",
    "Learn/Courses/Instrument_Air_Basics/Quiz/Quiz.html",
    "Learn/Courses/Instrument_Tubing_Valves_Fittings/Quiz/Quiz.html",
    "Learn/Courses/Leak_Off_Test_Basics/Quiz/Quiz.html",
    "Learn/Courses/Level_Measurement_Basics/Quiz/Quiz.html",
    "Learn/Courses/Liquid_Meter_Calibration_and_Meter_Factor/Quiz/Quiz.html",
    "Learn/Courses/Manual_Handling_and_Back_Safety/Quiz/Quiz.html",
    "Learn/Courses/Material_Balance_Basics/Quiz/Quiz.html",
    "Learn/Courses/Multiphase_Metering_Basics/Quiz/Quiz.html",
    "Learn/Courses/Multistage_pump/Quiz/Quiz.html",
    "Learn/Courses/NORM_Awareness_for_Well_Testing/Quiz/Quiz.html",
    "Learn/Courses/NPSH_and_Cavitation/Quiz/Quiz.html",
    "Learn/Courses/Nodal_Analysis_Basics/Quiz/Quiz.html",
    "Learn/Courses/Non_Darcy_Turbulence_in_Gas_Wells_Basics/Quiz/Quiz.html",
    "Learn/Courses/Oil_Rate_Estimation/Quiz/Quiz.html",
    "Learn/Courses/Oil_and_Gas_Rates_from_GOR/Quiz/Quiz.html",
    "Learn/Courses/Orifice_Meter_and_Gas_Measurement/Quiz/Quiz.html",
    "Learn/Courses/PD_5500_Basics/Quiz/Quiz.html",
    "Learn/Courses/PVT_Analysis_Basics/Quiz/Quiz.html",
    "Learn/Courses/Perforation_Basics/Quiz/Quiz.html",
    "Learn/Courses/Pigging_Basics/Quiz/Quiz.html",
    "Learn/Courses/Pipe_and_Vessel_Wall_Thickness/Quiz/Quiz.html",
    "Learn/Courses/Piping_and_Fittings/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Buildup_Test_Basics/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Derivative_and_Diagnostic_Plots/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Drop_and_Velocity/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Gauges/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Testing_and_Ratings/Quiz/Quiz.html",
    "Learn/Courses/Pressure_Transmitter_Basics/Quiz/Quiz.html",
    "Learn/Courses/Pressure_and_Hydrostatics/Quiz/Quiz.html",
    "Learn/Courses/Productivity_Index_and_IPR_Basics/Quiz/Quiz.html",
    "Learn/Courses/Radius_of_Investigation_and_Drainage_Radius_Basics/Quiz/Quiz.html",
    "Learn/Courses/Real_Gas_Pseudopressure_Concept_Basics/Quiz/Quiz.html",
    "Learn/Courses/Refractometer_Water_Salinity_Basics/Quiz/Quiz.html",
    "Learn/Courses/Relief_and_Control_Valves/Quiz/Quiz.html",
    "Learn/Courses/Reservoir_Boundaries_in_Well_Tests/Quiz/Quiz.html",
    "Learn/Courses/Reservoir_Rock_Properties_Basics/Quiz/Quiz.html",
    "Learn/Courses/Reservoir_Types_and_Fluids/Quiz/Quiz.html",
    "Learn/Courses/Rigless_Well_Testing_Basics/Quiz/Quiz.html",
    "Learn/Courses/Rock_Types_and_Petroleum_Geology_Basics/Quiz/Quiz.html",
    "Learn/Courses/Rupture_Discs_and_Relief_Basics/Quiz/Quiz.html",
    "Learn/Courses/SCADA_and_HMI_Basics/Quiz/Quiz.html",
    "Learn/Courses/Safe_Rig_Up_Rig_Down_and_Pressure_Testing/Quiz/Quiz.html",
    "Learn/Courses/Sand_Control_Equipment/Quiz/Quiz.html",
    "Learn/Courses/Sand_Production_and_Its_Effects/Quiz/Quiz.html",
    "Learn/Courses/Scale_Wax_and_Asphaltene_Basics/Quiz/Quiz.html",
    "Learn/Courses/Seals_and_Elastomers_Basics/Quiz/Quiz.html",
    "Learn/Courses/Separator_Controls_PCV_LCV_Sight_Glass/Quiz/Quiz.html",
    "Learn/Courses/Separator_Troubleshooting_Basics/Quiz/Quiz.html",
    "Learn/Courses/Separator_Types_and_Capacity/Quiz/Quiz.html",
    "Learn/Courses/Separator_and_Vessel_Sizing/Quiz/Quiz.html",
    "Learn/Courses/Shrinkage_Factor_and_Stock_Tank_Oil/Quiz/Quiz.html",
    "Learn/Courses/Skin_Factor_Explained/Quiz/Quiz.html",
    "Learn/Courses/Skin_Types_Partial_Penetration_and_Perforation_Basics/Quiz/Quiz.html",
    "Learn/Courses/Steady_Pseudo_Steady_and_Transient_Flow_Basics/Quiz/Quiz.html",
    "Learn/Courses/Steam_Exchanger/Quiz/Quiz.html",
    "Learn/Courses/Storage_Tank/Quiz/Quiz.html",
    "Learn/Courses/Subsea_Tree_and_BOP_Basics/Quiz/Quiz.html",
    "Learn/Courses/Superposition_Principle_Basics/Quiz/Quiz.html",
    "Learn/Courses/Surface_Safety_Valve_Basics/Quiz/Quiz.html",
    "Learn/Courses/Surface_Test_Tree_Components_Basics/Quiz/Quiz.html",
    "Learn/Courses/Tanks_and_Flow_Returns/Quiz/Quiz.html",
    "Learn/Courses/Temperature_Measurement_Basics/Quiz/Quiz.html",
    "Learn/Courses/Transfer-pump/Quiz/Quiz.html",
    "Learn/Courses/Triplex_and_Reinjection_Pumps/Quiz/Quiz.html",
    "Learn/Courses/Turbine_Flow_Meter/Quiz/Quiz.html",
    "Learn/Courses/Type_Curve_Matching_Basics/Quiz/Quiz.html",
    "Learn/Courses/Unit_Conversions/Quiz/Quiz.html",
    "Learn/Courses/Valve_Operation_Safety/Quiz/Quiz.html",
    "Learn/Courses/Valve_Types_Gate_Needle_Ball_Plug/Quiz/Quiz.html",
    "Learn/Courses/Volumetric_Oil_in_Place_Basics/Quiz/Quiz.html",
    "Learn/Courses/WMS_Course/Quiz/Quiz.html",
    "Learn/Courses/Water_Filtration_Basics/Quiz/Quiz.html",
    "Learn/Courses/Water_Hammer_Basics/Quiz/Quiz.html",
    "Learn/Courses/Water_Salinity_and_Chloride_Titration/Quiz/Quiz.html",
    "Learn/Courses/Well_Barriers_and_Integrity_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Control_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Burners/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Equipment_Selection_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Fluid_Sampling_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Layout/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Objectives_and_Design_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Planning/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Reporting_Basics/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Sequences/Quiz/Quiz.html",
    "Learn/Courses/Well_Test_Types_Overview/Quiz/Quiz.html",
    "Learn/Courses/Well_Testing_crash_course/Quiz/Quiz.html",
    "Learn/Courses/Wellbore_Storage_Basics/Quiz/Quiz.html",
    "Learn/Courses/Wellhead_Components_and_Their_Job/Quiz/Quiz.html",
    "Learn/Courses/Wellhead_Equipment_Ratings_and_Quality_Levels/Quiz/Quiz.html",
    "Learn/Courses/burnerboom/Quiz/Quiz.html",
    "Learn/Courses/chokemanifold/Quiz/Quiz.html",
    "Learn/Courses/diverter-manifold/Quiz/Quiz.html",
    "Learn/Courses/flowhead/Quiz/Quiz.html",
    "Learn/Courses/separator/Quiz/Quiz.html",
    "Learn/Courses/tanks/Quiz/Quiz.html"
  ]);
  if (!identified.has(route)) return;
  const module = document.createElement('script');
  module.src = new URL('ofu-certificate-appearance.js', source.src);
  document.head.append(module);
})();
