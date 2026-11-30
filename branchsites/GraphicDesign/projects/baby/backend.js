import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, setDoc, getDoc, getDocs, onSnapshot, query, orderBy }
  from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendPasswordResetEmail, sendEmailVerification, signOut, GoogleAuthProvider, signInWithPopup, updateProfile }
  from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

export const configured = !String(firebaseConfig.apiKey).startsWith("REPLACE");
let auth, db;
if (configured) { const app = initializeApp(firebaseConfig); auth = getAuth(app); db = getFirestore(app); }

export const onAuth = (cb) => onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email, name: u.displayName, verified: u.emailVerified } : null));
export const signUp = async (email, pass, name) => {
  const c = await createUserWithEmailAndPassword(auth, email, pass);
  if (name) await updateProfile(c.user, { displayName: name });
  try { await sendEmailVerification(c.user); } catch (e) {}
};
export const signIn = (e, p) => signInWithEmailAndPassword(auth, e, p);
export const google = () => signInWithPopup(auth, new GoogleAuthProvider());
export const reset = (e) => sendPasswordResetEmail(auth, e);
export const logout = () => signOut(auth);

const col = (uid, name) => collection(db, "users", uid, name);
export const subscribe = (uid, name, cb) =>
  onSnapshot(query(col(uid, name), orderBy("createdAt", "desc")), (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))));
export const add = (uid, name, data) => addDoc(col(uid, name), { ...data, createdAt: Date.now() });
export const update = (uid, name, id, data) => updateDoc(doc(db, "users", uid, name, id), data);
export const remove = (uid, name, id) => deleteDoc(doc(db, "users", uid, name, id));
export const getProfile = async (uid) => { const s = await getDoc(doc(db, "users", uid, "meta", "profile")); return s.exists() ? s.data() : {}; };
export const setProfile = (uid, d) => setDoc(doc(db, "users", uid, "meta", "profile"), d, { merge: true });
export const readAll = async (uid, name) => (await getDocs(col(uid, name))).docs.map((d) => ({ id: d.id, ...d.data() }));
