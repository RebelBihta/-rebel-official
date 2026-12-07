import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

const origin = "https://rebelbihta.github.io";
const base = "http://127.0.0.1:8787";
const child = spawn(process.execPath, ["./node_modules/wrangler/bin/wrangler.js", "dev", "--local", "--ip", "127.0.0.1", "--port", "8787"], {
  detached: true,
  stdio: ["ignore", "pipe", "pipe"],
});
let logs = "";
child.stdout.on("data", (chunk) => { logs = (logs + chunk.toString()).slice(-12000); });
child.stderr.on("data", (chunk) => { logs = (logs + chunk.toString()).slice(-12000); });

async function request(path, options = {}) {
  return fetch(base + path, {
    ...options,
    signal: AbortSignal.timeout(4000),
    headers: { Origin: origin, ...(options.headers || {}) },
  });
}

try {
  let ready = false;
  for (let i = 0; i < 30; i++) {
    if (child.exitCode !== null) throw new Error("Wrangler exited early. " + logs);
    try {
      const response = await request("/health");
      if (response.status === 200) { ready = true; break; }
    } catch {}
    await delay(500);
  }
  if (!ready) throw new Error("Worker did not become ready. " + logs);

  const health = await request("/health");
  const healthBody = await health.json();
  if (healthBody.ok !== true || health.headers.get("cache-control")?.includes("no-store") !== true) {
    throw new Error("Health endpoint or no-store headers failed.");
  }

  const blockedOrigin = await fetch(base + "/health", {
    headers: { Origin: "https://attacker.example" },
    signal: AbortSignal.timeout(4000),
  });
  if (blockedOrigin.status !== 403) throw new Error("Untrusted origin was not rejected.");

  const unauthenticated = await request("/v1/me");
  if (unauthenticated.status !== 401) throw new Error("Private profile endpoint did not require authentication.");

  const devicesUnauth = await request("/v1/devices");
  if (devicesUnauth.status !== 401) throw new Error("Device listing did not require authentication.");
  const reauthUnauth = await request("/v1/auth/reauth/options", { method: "POST" });
  if (reauthUnauth.status !== 401) throw new Error("Step-up authentication route did not require a session.");
  const reauthVerifyUnauth = await request("/v1/auth/reauth/verify", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{}",
  });
  if (reauthVerifyUnauth.status !== 401) throw new Error("Step-up verification did not require a session.");
  const recoveryUnauth = await request("/v1/account/recovery-codes", { method: "POST" });
  if (recoveryUnauth.status !== 401) throw new Error("Recovery code generation did not require authentication.");
  const invalidRecovery = await request("/v1/auth/recovery/verify", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: "bad", code: "invalid" }),
  });
  if (invalidRecovery.status !== 400) throw new Error("Recovery input validation failed.");

  const invalidRegistration = await request("/v1/auth/passkey/register/options", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: "x", displayName: "x" }),
  });
  if (invalidRegistration.status !== 400) throw new Error("Registration input validation failed.");

  const registration = await request("/v1/auth/passkey/register/options", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ username: "ci_smoke_user", displayName: "CI Smoke User" }),
  });
  if (registration.status !== 200) throw new Error("Passkey registration options failed: " + await registration.text());
  const registrationBody = await registration.json();
  if (!registrationBody.challengeId || !registrationBody.options?.challenge || registrationBody.options?.rp?.id !== "rebelbihta.github.io") {
    throw new Error("Passkey registration options are incomplete.");
  }

  const login = await request("/v1/auth/passkey/login/options", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{}",
  });
  if (login.status !== 200) throw new Error("Passkey login options failed: " + await login.text());
  const loginBody = await login.json();
  if (!loginBody.challengeId || !loginBody.options?.challenge) throw new Error("Passkey login options are incomplete.");

  console.log("REBEL CONNECT Worker smoke tests passed: origin policy, private route auth, account/device/recovery and step-up route protection, recovery input validation and passkey registration/login option generation.");
} finally {
  if (child.pid) {
    try { process.kill(-child.pid, "SIGTERM"); } catch {}
    child.kill("SIGTERM");
    await Promise.race([once(child, "exit").catch(() => {}), delay(3000)]);
  }
}
