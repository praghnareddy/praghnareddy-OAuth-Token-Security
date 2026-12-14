# Security Risks of OAuth Token Mismanagement in Modern Web Applications

[Open the interactive simulator](https://oauth-token-security.exoticlight64.chatgpt.site)

Compare how storage, expiry, refresh token rotation, logout revocation and replay protection affect token lifecycle risk. The simulator uses predefined policy choices, with no logins, credentials or external API calls.

## Quick demonstration

1. Open index.html locally or follow the live link. Start with Baseline at minute 10.
2. Change only the lifetime to five minutes. The example is now expired. The bearer replay rating stays high.
3. Choose Stronger controls. Review each assumption, including sender binding, which extends the original study.
4. Export the policy review as CSV. Changing time affects only the validity illustration.

## Implementation and limits

HTML, CSS and JavaScript run entirely in the browser. Each row maps three settings to qualitative ratings. The count of low-risk settings is not a probability or security certificate. No real service is inspected. This educational model is separate from the local experiment described in the dissertation.

Run `node test.cjs` from the project directory to check all 243 policy combinations, including the minute before expiry and the expiry boundary. The demo itself needs no installation.

[OAuth 2.0 Security Best Current Practice, RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html)

