"use client";

import { useState, type FormEvent } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Could not sign in.";
        throw new Error(message);
      }
      window.location.assign("/shafa-pos");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in.");
      setBusy(false);
    }
  };

  return (
    <main className="adminGate">
      <form className="adminGateCard" onSubmit={submit}>
        <p className="adminGateEyebrow">Shafa&apos;s Dessert House · Owner access</p>
        <h1>Sign in to POS</h1>
        <p className="adminGateCopy">Use your owner password to manage the menu and point of sale.</p>
        <label className="adminGateLabel" htmlFor="admin-password">
          Owner password
        </label>
        <input
          id="admin-password"
          className="adminGateInput"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "admin-login-error" : undefined}
        />
        {error && (
          <p id="admin-login-error" className="adminGateError" role="alert">
            {error}
          </p>
        )}
        <button className="adminGateSubmit" type="submit" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
