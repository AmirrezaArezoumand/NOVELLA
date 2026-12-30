# Security requirements

- Authorisation enforced in the API on every object (IDOR).
- Argon2id passwords; OTP expiry, resend limits, rate limiting; MFA for privileged admins.
- Secure, HttpOnly, SameSite cookies; CSRF protection; CSP and security headers.
- Server-side price calculation; verified, replay-protected payment callbacks.
- Upload type/size validation and metadata stripping.
- Secrets only in environment variables; dependency audit in CI; backups and audit logs.
