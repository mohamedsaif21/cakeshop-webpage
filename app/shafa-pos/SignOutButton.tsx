"use client";

import { useState } from "react";
import s from "./PosApp.module.css";

export default function SignOutButton() {
  const [error, setError] = useState("");

  const signOut = async () => {
    setError("");
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) throw new Error("Could not sign out. Please try again.");
      window.location.assign("/shafa-pos");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign out.");
    }
  };

  return (
    <>
      <button className={s.signOutBtn} type="button" onClick={signOut}>
        Sign out
      </button>
      {error && <span className={s.signOutError} role="alert">{error}</span>}
    </>
  );
}
