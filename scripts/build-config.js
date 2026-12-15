const fs = require("fs");
const path = require("path");

let config = null;

if (process.env.FIREBASE_CONFIG_JSON && process.env.FIREBASE_CONFIG_JSON.trim()) {
  try {
    config = JSON.parse(process.env.FIREBASE_CONFIG_JSON);
  } catch (err) {
    console.error("Failed to parse FIREBASE_CONFIG_JSON:", err.message);
    process.exit(1);
  }
} else if (process.env.FIREBASE_API_KEY && process.env.FIREBASE_DATABASE_URL) {
  config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
    databaseURL: process.env.FIREBASE_DATABASE_URL,
    projectId: process.env.FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.FIREBASE_APP_ID || ""
  };
}

const outPath = path.join(__dirname, "..", "public", "config.js");
const content = "// Generated at build time — do not commit\nwindow.__FIREBASE_CONFIG__ = " + JSON.stringify(config) + ";\n";
fs.writeFileSync(outPath, content, "utf8");
console.log(config ? "Wrote public/config.js with Firebase config." : "Wrote public/config.js (no Firebase env vars set; local mode).");
