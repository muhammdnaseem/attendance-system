# Fingerprint Setup – Documentation & Flow

This document describes how you can add **fingerprint authentication** to the Attendance System and integrate it with **laptop fingerprint sensors** (e.g. Windows Hello, Touch ID). It covers the flow, options, and implementation steps at a high level.

---

## 1. Overview

**Goal:** Allow students (and optionally lecturers) to sign in or mark attendance using their device’s fingerprint (e.g. built-in laptop fingerprint reader) instead of or in addition to password.

**Typical use cases:**

- **Login:** “Sign in with fingerprint” on the web app.
- **Attendance:** “Mark attendance with fingerprint” during class (instead of or in addition to a button/QR).

**Important:** Browsers do not get raw fingerprint images. They use the **Web Authentication API (WebAuthn)** so the device (e.g. laptop) does the biometric check and only a secure “credential” is sent to your server.

---

## 2. How It Works (High Level)

1. **Enrollment (one-time):**
   - User is already logged in (e.g. with username/password).
   - Frontend asks the browser to create a **credential** bound to the device’s biometric (fingerprint / Windows Hello / Touch ID).
   - Browser/OS prompts: “Use fingerprint to register.”
   - Server stores a **public key** and links it to the user (e.g. `userId`).

2. **Authentication (each login or attendance):**
   - User chooses “Sign in with fingerprint” (or “Mark attendance with fingerprint”).
   - Frontend asks the browser to **sign a challenge** with the same credential.
   - Browser/OS prompts: “Use fingerprint to sign in.”
   - Server verifies the signature with the stored public key and identifies the user (or marks attendance).

So: **no fingerprint image is ever sent**. Only cryptographic keys and signatures are used.

---

## 3. Flow Diagrams

### 3.1 Enrollment (register fingerprint for a user)

```
┌──────────┐     ┌─────────────┐     ┌─────────────┐     ┌──────────┐
│  User    │     │  Frontend   │     │  Backend    │     │  Browser │
│ (logged  │     │  (React)    │     │  (Node.js)  │     │  (WebAuthn)
│  in)     │     │             │     │             │     │           │
└────┬─────┘     └──────┬──────┘     └──────┬──────┘     └─────┬────┘
     │                  │                   │                   │
     │  Click "Register │                   │                   │
     │  fingerprint"    │                   │                   │
     │────────────────>│                   │                   │
     │                  │  POST /webauthn/ │                   │
     │                  │  register-options│                   │
     │                  │─────────────────>│                   │
     │                  │                   │  Create challenge,│
     │                  │                   │  options (rp, user│
     │                  │                   │  id, pubKeyCredParams)
     │                  │  options          │                   │
     │                  │<─────────────────│                   │
     │                  │  navigator.credentials.create(options)
     │                  │──────────────────────────────────────>│
     │                  │                   │                   │
     │                  │                   │     [User scans    │
     │                  │                   │      fingerprint] │
     │                  │  credential       │                   │
     │                  │<──────────────────────────────────────│
     │                  │  POST /webauthn/  │                   │
     │                  │  register-verify  │                   │
     │                  │  (credential)     │                   │
     │                  │─────────────────>│                   │
     │                  │                   │  Verify & store   │
     │                  │                   │  public key for  │
     │                  │                   │  userId           │
     │                  │  200 OK           │                   │
     │                  │<─────────────────│                   │
     │  "Fingerprint    │                   │                   │
     │   registered"    │                   │                   │
     │<─────────────────│                   │                   │
```

### 3.2 Login with fingerprint

```
┌──────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  User    │     │  Frontend   │     │  Backend    │     │  Browser   │
└────┬─────┘     └──────┬──────┘     └──────┬──────┘     └──────┬─────┘
     │                  │                   │                   │
     │  Click "Sign in  │                   │                   │
     │  with fingerprint"                   │                   │
     │────────────────>│                   │                   │
     │                  │  POST /webauthn/  │                   │
     │                  │  login-options    │                   │
     │                  │─────────────────>│                   │
     │                  │  challenge +      │                   │
     │                  │  allowCredentials │                   │
     │                  │<─────────────────│                   │
     │                  │  navigator.credentials.get(options)    │
     │                  │──────────────────────────────────────>│
     │                  │                   │  [Fingerprint]    │
     │                  │  assertion        │                   │
     │                  │<──────────────────────────────────────│
     │                  │  POST /webauthn/  │                   │
     │                  │  login-verify     │                   │
     │                  │─────────────────>│                   │
     │                  │                   │  Verify signature,│
     │                  │                   │  find userId,     │
     │                  │                   │  issue JWT        │
     │                  │  { token, role }  │                   │
     │                  │<─────────────────│                   │
     │  Redirect to     │                   │                   │
     │  dashboard       │                   │                   │
     │<─────────────────│                   │                   │
```

### 3.3 Mark attendance with fingerprint (optional)

Same as login flow, but:

- Backend endpoint: e.g. `POST /attendance/mark-with-webauthn`.
- Request includes: assertion + courseId/scheduleId/sessionId.
- Backend verifies assertion → gets userId → creates attendance record for that user and course/session.

---

## 4. Laptop Fingerprint (Windows Hello / Touch ID)

- **Windows:** Built-in fingerprint readers usually work with **Windows Hello**. Browsers that support WebAuthn (Chrome, Edge, etc.) can use “platform” authenticators, which include Windows Hello (PIN or fingerprint).
- **macOS:** **Touch ID** is exposed as a platform authenticator when the browser supports it.
- **Linux:** Depends on hardware and PAM/configuration; some setups support fingerprint with WebAuthn.

So “laptop fingerprint” in this context means: **use the device’s built-in biometric via WebAuthn**, not a separate USB fingerprint scanner (those can also be used if the OS treats them as a platform or roaming authenticator).

**Requirements:**

- Device has a fingerprint sensor (or Windows Hello / Touch ID).
- Browser supports WebAuthn (Chrome, Edge, Firefox, Safari).
- Site served over **HTTPS** (or localhost for development).
- Backend can store and verify public keys (e.g. in MongoDB).

---

## 5. Backend Implementation Outline (Node.js)

1. **Dependencies**
   - `@simplewebauthn/server` (or similar) for challenge generation and verification.

2. **Storage**
   - New collection or fields, e.g.:
     - `userId`, `credentialID`, `publicKey`, `counter`, `deviceName` (optional).

3. **Endpoints**
   - **Registration:**
     - `POST /webauthn/register-options`  
       - Input: `userId` (from JWT/session).  
       - Output: WebAuthn `PublicKeyCredentialCreationOptions` (challenge, rp, user, pubKeyCredParams).
     - `POST /webauthn/register-verify`  
       - Input: credential response from browser.  
       - Verify and store credential for that user.

   - **Login:**
     - `POST /webauthn/login-options`  
       - Input: optional `username` or nothing (allowCredentials can be empty for discoverable credentials).  
       - Output: WebAuthn `PublicKeyCredentialRequestOptions` (challenge, allowCredentials, etc.).
     - `POST /webauthn/login-verify`  
       - Input: assertion response from browser.  
       - Verify signature, get userId, issue JWT (same as password login).

4. **Security**
   - Challenges: one-time, short-lived (e.g. 5 minutes), stored in memory or Redis.
   - Verify origin and RP ID.
   - Use counter to prevent cloning.

---

## 6. Frontend Implementation Outline (React)

1. **Registration (after password login):**
   - Call `POST /webauthn/register-options` with auth token.
   - Call `navigator.credentials.create(options)`.
   - Send result to `POST /webauthn/register-verify`.
   - Show “Fingerprint registered” and optionally “Sign in with fingerprint” on login page.

2. **Login:**
   - “Sign in with fingerprint” button.
   - Call `POST /webauthn/login-options` (optional username).
   - Call `navigator.credentials.get(options)`.
   - Send assertion to `POST /webauthn/login-verify`.
   - Store JWT and redirect (reuse existing login flow).

3. **Attendance (if applicable):**
   - “Mark attendance with fingerprint” on attendance page.
   - Same `get()` flow; send assertion + course/session id to your attendance-webauthn endpoint.

---

## 7. Step-by-Step Integration Checklist

- [ ] Backend: Add WebAuthn library and credential storage (e.g. MongoDB).
- [ ] Backend: Implement `/webauthn/register-options` and `/webauthn/register-verify`.
- [ ] Backend: Implement `/webauthn/login-options` and `/webauthn/login-verify`.
- [ ] Frontend: “Register fingerprint” page/section (after login).
- [ ] Frontend: “Sign in with fingerprint” on login page.
- [ ] Test on device with fingerprint (Windows Hello / Touch ID) over HTTPS.
- [ ] Optional: Attendance endpoint that accepts WebAuthn assertion and records attendance.

---

## 8. References

- [Web Authentication API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)
- [SimpleWebAuthn (server & browser)](https://simplewebauthn.dev/)
- [FIDO2 / WebAuthn (FIDO Alliance)](https://fidoalliance.org/fido2/)
- [Windows Hello](https://support.microsoft.com/en-us/windows/sign-in-with-windows-hello-352acd57-9f87-4c2e-b833-26d86b0318d2)

---

## 9. Summary

| Topic | Description |
|-------|-------------|
| **What** | Login (and optionally attendance) using device fingerprint via WebAuthn. |
| **Laptop fingerprint** | Use built-in sensor via Windows Hello / Touch ID; no raw fingerprint leaves the device. |
| **Flow** | Enroll once (create credential), then authenticate (get assertion); backend verifies and issues JWT. |
| **Backend** | Store public keys per user; implement options + verify endpoints. |
| **Frontend** | `navigator.credentials.create()` and `navigator.credentials.get()`; send results to backend. |

This document is a **guide and flow reference**. Actual code changes (backend routes, DB schema, React components) can be added when you are ready to implement.
