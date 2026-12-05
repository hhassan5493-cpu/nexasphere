
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase-browser";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Completing your sign-in...");

  useEffect(() => {
    async function completeSignIn() {
      const code = new URLSearchParams(window.location.search).get("code");

      if (!code) {
        setMessage("Authentication code is missing. Please try signing in again.");
        return;
      }

      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        setMessage("Sign-in failed: " + error.message);
        return;
      }

      router.replace("/");
    }

    completeSignIn();
  }, [router]);

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1>NexaSphere</h1>
        <p>{message}</p>
      </div>
    </main>
  );
}

