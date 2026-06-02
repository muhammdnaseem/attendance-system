# PowerShell Execution Policy Fix

If you encounter the error:
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

## Quick Fix (Current Session Only)

Run this command in PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force
```

Then run `npm install` or `npm run dev` again.

## Permanent Fix (Recommended)

Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
```

This allows npm and other scripts to run without issues.

## Alternative: Use Command Prompt (cmd)

Instead of PowerShell, you can use Command Prompt (cmd):
1. Open Command Prompt
2. Navigate to backend directory: `cd "e:\Attendance system\backend"`
3. Run: `npm install` or `npm run dev`

## Verify Fix

After setting the policy, verify it works:
```powershell
npm --version
```

If it shows the npm version, the fix worked!

## Notes

- `RemoteSigned` allows local scripts to run without signing
- `Scope Process` applies only to current PowerShell session
- `Scope CurrentUser` applies to your user account permanently
- Administrator rights may be required for system-wide changes
