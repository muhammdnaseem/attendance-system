# OpenSSL / Node.js 17+ Fix

## The Error You Saw

```
Error: error:0308010C:digital envelope routines::unsupported
```

## Why It Happens

- **Node.js 17+** (you have v22) uses **OpenSSL 3.0**.
- OpenSSL 3.0 **removed** support for some old crypto algorithms (e.g. MD4).
- **Create React App 4** (react-scripts 4.x) uses an older **webpack** that relies on those algorithms.
- So when the frontend builds, Node’s crypto layer throws “digital envelope routines::unsupported”.

So: **new Node + old webpack = this error**. It’s not a bug in your code.

## What We Changed

In `package.json`, the **start** and **build** scripts were updated to set:

```text
NODE_OPTIONS=--openssl-legacy-provider
```

This makes Node use the **legacy OpenSSL provider**, so the old webpack can run.

## How to Run the Frontend

From the `website` folder:

```bash
npm start
```

No need to set anything else; the script already includes the fix.

## If You Still See the Error

Set the option in your shell **before** `npm start`:

**PowerShell:**

```powershell
$env:NODE_OPTIONS="--openssl-legacy-provider"
npm start
```

**Command Prompt (cmd):**

```cmd
set NODE_OPTIONS=--openssl-legacy-provider
npm start
```

## Other Options

1. **Use Node 16 LTS**  
   Install Node 16 and run the project with it (no script change needed).
2. **Upgrade later**  
   Migrating to a newer build setup (e.g. Create React App 5 or Vite) avoids this flag.

For now, using `--openssl-legacy-provider` in the scripts is the standard fix for CRA 4 on Node 17+.
