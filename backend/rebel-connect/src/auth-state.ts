export interface AuthStateEnv {
  AUTH_STATE: DurableObjectNamespace;
}

type ChallengeRecord = {
  challenge: string;
  flow: "registration" | "authentication" | "add-passkey" | "reauthentication";
  userId?: string;
  username?: string;
  displayName?: string;
  webauthnUserId?: string;
  expiresAt: number;
  sessionId?: string;
  ip?: string;
};

export class AuthState implements DurableObject {
  private state: DurableObjectState;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

    if (url.pathname === "/challenge/put") {
      const record = await request.json() as ChallengeRecord;
      if (!record.challenge || !record.flow || !record.expiresAt || record.expiresAt <= Date.now()) {
        return Response.json({ error: "Invalid challenge" }, { status: 400 });
      }
      await this.state.storage.put("challenge", record);
      await this.state.storage.setAlarm(record.expiresAt);
      return Response.json({ ok: true });
    }

    if (url.pathname === "/challenge/consume") {
      const record = await this.state.storage.get<ChallengeRecord>("challenge");
      await this.state.storage.delete("challenge");
      if (!record || record.expiresAt < Date.now()) {
        return Response.json({ error: "Challenge expired or already used" }, { status: 410 });
      }
      return Response.json(record);
    }

    if (url.pathname === "/rate/check") {
      const body = await request.json() as { key: string; limit: number; windowMs: number };
      if (!body.key || !Number.isInteger(body.limit) || body.limit < 1 || !Number.isInteger(body.windowMs) || body.windowMs < 1000) {
        return Response.json({ error: "Invalid rate limit" }, { status: 400 });
      }
      const now = Date.now();
      const old = (await this.state.storage.get<number[]>("rate:" + body.key)) || [];
      const active = old.filter((time) => time > now - body.windowMs);
      if (active.length >= body.limit) {
        return Response.json({ allowed: false, retryAfterMs: Math.max(1000, active[0] + body.windowMs - now) });
      }
      active.push(now);
      await this.state.storage.put("rate:" + body.key, active);
      return Response.json({ allowed: true, remaining: body.limit - active.length });
    }

    return new Response("Not found", { status: 404 });
  }

  async alarm(): Promise<void> {
    await this.state.storage.delete("challenge");
  }
}
