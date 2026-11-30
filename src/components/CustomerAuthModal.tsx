import React, { useState } from "react";
import { Icon, Button } from "./SharedUI";
import {
  registerCustomerWithEmailPassword,
  signInWithEmailPassword,
  signInWithGooglePopup,
} from "../services/firestoreService";

export function CustomerAuthModal({
  close,
  onSuccess,
}: {
  close: () => void;
  onSuccess?: () => void;
}) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleGoogle = async () => {
    setError("");
    setBusy(true);
    try {
      await signInWithGooglePopup();
      onSuccess?.();
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google Sign-In failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "signin") {
        await signInWithEmailPassword(email, password);
      } else {
        if (fullName.trim().length < 2) {
          throw new Error("Please enter your full name.");
        }
        if (phone.trim().length < 7) {
          throw new Error("Please enter a valid mobile number.");
        }
        await registerCustomerWithEmailPassword(fullName, phone, email, password);
      }
      onSuccess?.();
      close();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed.";
      if (msg.includes("auth/operation-not-allowed")) {
        setError(
          "Email/Password provider is not enabled yet in Firebase Console. Please use Google Sign-In above, or enable Email/Password under Firebase Console → Authentication → Sign-in method.",
        );
      } else {
        setError(msg);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="dialog auth-dialog" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close sign in modal">
          <Icon name="close" />
        </button>
        <p className="eyebrow">CUSTOMER ACCOUNT</p>
        <h2>{mode === "signin" ? "Sign in to DineEase" : "Create customer account"}</h2>
        <p>
          Track orders, request cancellations, and manage your table reservations. Guest checkout
          remains available without an account.
        </p>

        {error && <div className="auth-error-box">{error}</div>}

        <Button className="full-btn" disabled={busy} onClick={() => void handleGoogle()}>
          {busy ? "Please wait..." : "Continue with Google"}
          <Icon name="arrow" />
        </Button>

        <div className="auth-divider">
          <span>or with email &amp; password</span>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)}>
          {mode === "signup" && (
            <>
              <label>
                Full name
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                />
              </label>
              <label>
                Mobile number
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </label>
            </>
          )}
          <label>
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
            />
          </label>
          <Button type="submit" variant="outline" className="full-btn" disabled={busy}>
            {mode === "signin" ? "Sign in" : "Create customer account"}
          </Button>
        </form>

        <div className="auth-switch-row">
          {mode === "signin" ? (
            <button type="button" onClick={() => setMode("signup")}>
              New to DineEase? Create a customer account
            </button>
          ) : (
            <button type="button" onClick={() => setMode("signin")}>
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
