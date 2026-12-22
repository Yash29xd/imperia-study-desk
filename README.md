# Imperia Study Desk

Interactive UniGe Computer Engineering first-semester study planner. Open the live GitHub Pages site, select a date, follow lesson links, and mark tasks complete.

## Error log sync
The log saves locally immediately. To sync, open GitHub Gist sync, use a fine-grained personal access token with Gists read/write permission, and set a strong encryption passphrase. The app creates an unlisted (secret) Gist containing AES-256-GCM encrypted log data, with a PBKDF2-SHA256 derived key. Secret gists are not private; encryption protects the notes. Neither token nor passphrase is persisted. Keep the passphrase and Gist ID safe for access from another device. Progress is local only. Do not enter sensitive personal data.

The site has no backend. Official course material takes precedence; exam dates are published sittings, not reservations.
