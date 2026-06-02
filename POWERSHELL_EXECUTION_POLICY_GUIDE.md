# Why the npm Error Happens & How to Fix It Permanently

## What Error You See

```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running 
scripts is disabled on this system.
```

---

## Why It Happens (Root Cause)

### 1. **It's a Windows Security Feature, Not a Bug**

- Windows PowerShell has an **Execution Policy** that controls which scripts can run.
- By default, on many Windows systems it is set to **Restricted**, which blocks **all** scripts (including `npm.ps1`).
- This is **intentional** to reduce the risk of malicious scripts running without your knowledge.

### 2. **It's Not Your Node.js Installation**

- Node.js is installed correctly.
- The problem is **PowerShell’s policy**, not npm or Node.js itself.
- The same Node.js install would work in **Command Prompt (cmd)** or after changing the policy.

### 3. **Why npm Is Affected**

- When you run `npm`, Windows actually runs the script:  
  `C:\Program Files\nodejs\npm.ps1`
- PowerShell refuses to run that `.ps1` file when the execution policy is Restricted (or similar).
- So you get the "scripts are disabled" error even though you only typed `npm run dev`.

---

## Is It Due to Your System Installation?

| What | Is it the cause? |
|------|------------------|
| Node.js / npm installation | **No** – they are fine. |
| Windows / PowerShell defaults | **Yes** – default policy often blocks scripts. |
| Your PC / admin settings | **Maybe** – company or admin may have set policy to Restricted. |

So: **it’s due to how Windows/PowerShell is configured on your system**, not because Node or npm are broken.

---

## How to Fix It

You have three main options. Option A is the one we recommend for most users.

---

### Option A: Fix Permanently for Your User (Recommended)

Run PowerShell **as Administrator** (right‑click PowerShell → “Run as administrator”), then run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
```

- **What it does:** Allows your own scripts and local scripts to run; still requires downloaded scripts to be signed (safe default).
- **Scope:** Only your user account, no admin rights needed after this.
- **Permanent:** Survives restarts and new terminals.

Then in **any** terminal (no need to run as admin):

```powershell
cd "E:\Attendance system\backend"
npm run dev
```

---

### Option B: Fix Only for Current Terminal Session (Temporary)

In the same PowerShell window where you run npm:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force
```

Then:

```powershell
npm run dev
```

- **Lasts only:** Until you close that PowerShell window.
- **Use when:** You don’t want to change the policy permanently, or you can’t run as admin.

---

### Option C: Use Command Prompt (cmd) Instead of PowerShell

You can avoid PowerShell’s policy completely by using **Command Prompt**:

1. Press `Win + R`, type `cmd`, press Enter.
2. Run:

```cmd
cd /d "E:\Attendance system\backend"
npm run dev
```

- **Why it works:** Execution policy applies to **PowerShell**, not to cmd. So `npm` runs without that error.
- **Drawback:** You have to use cmd for npm in this project (or fix the policy once with Option A).

---

## Summary Table

| Method | Command / Action | Permanent? |
|--------|-------------------|------------|
| **A. Recommended** | In **Admin** PowerShell: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force` | Yes |
| **B. This session only** | In same window: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force` | No |
| **C. Use cmd** | Use Command Prompt and run `npm run dev` from project folder | N/A (avoids policy) |

---

## After Fixing

1. **Close and reopen** your terminal (if you used Option A or B).
2. Go to the backend folder:
   ```powershell
   cd "E:\Attendance system\backend"
   ```
3. Run:
   ```powershell
   npm run dev
   ```

You should no longer see the “scripts are disabled” error.

---

## Quick Answer to Your Question

- **Why is it happening?**  
  Because **PowerShell’s execution policy** on your system is set to a level that blocks scripts (like `npm.ps1`). That’s a Windows security setting, not a broken install.

- **Is it due to my system installation?**  
  It’s due to **how your system is configured** (Windows/PowerShell policy), not due to Node.js or npm being installed incorrectly.

- **How do I fix it?**  
  Use **Option A** (run as Administrator once):  
  `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force`  
  Then `npm run dev` will work in any new terminal.
