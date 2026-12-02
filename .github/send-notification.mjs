import admin from "firebase-admin";

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) { console.error("Missing FIREBASE_SERVICE_ACCOUNT secret"); process.exit(1); }
const sa = JSON.parse(raw);
console.log("Service account project_id:", sa.project_id);
admin.initializeApp({ credential: admin.credential.cert(sa) });

const title = process.env.N_TITLE;
const body = process.env.N_BODY;
const url = process.env.N_URL || "";
const db = admin.firestore();

const snap = await db.collection("pushTokens").get();
// Remove known junk docs (test/placeholder tokens; admin SDK bypasses rules)
const junk = snap.docs.filter((d) => String(d.data().token || "").length < 100);
await Promise.all(junk.map((d) => d.ref.delete().then(() => console.log("PURGED junk doc", d.id.slice(0, 12)))));
const liveDocs = snap.docs.filter((d) => String(d.data().token || "").length >= 100);
const tokens = liveDocs.map((d) => d.data().token).filter(Boolean);
console.log("Subscribers:", tokens.length);
liveDocs.forEach((d) => { const t = String(d.data().token || ""); console.log("TOKEN_SHAPE len=" + t.length, "colon=" + t.includes(":"), "created=" + (d.data().createdAt ? d.data().createdAt.toDate().toISOString() : "n/a")); });

let ok = 0, failed = 0;
for (let i = 0; i < tokens.length; i += 500) {
  const batch = tokens.slice(i, i + 500);
  const res = await admin.messaging().sendEachForMulticast({
    tokens: batch,
    data: { title, body, url },
    webpush: { headers: { Urgency: "high", TTL: "86400" } },
  });
  ok += res.successCount;
  failed += res.failureCount;
  const dead = [];
  res.responses.forEach((r, idx) => {
    const code = r.error && r.error.code;
    if (r.error) console.log("SEND_FAIL", code, String(r.error.message || "").slice(0, 200));
    if (code === "messaging/registration-token-not-registered" || code === "messaging/invalid-registration-token") dead.push(batch[idx]);
  });
  await Promise.all(dead.map((t) => db.collection("pushTokens").doc(t).delete()));
}
console.log(`Sent: ${ok}, failed: ${failed}`);
