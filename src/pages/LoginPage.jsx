import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Container from "@/components/layout/Container";
import { useAuth } from "@/context/useAuth";
import { style } from "@/data/styles";

export default function LoginPage() {
  const { token, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (token) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await login({ username, password });
    } catch (err) {
      setError(err.message || "Failed to log in. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <Container className="py-8">
      <section className="mx-auto w-full max-w-md space-y-6 rounded-xl border border-border bg-card p-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
        </div>
        {error && <p role="alert">{error}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Username
            <input
              className={style.input}
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Password
            <input
              className={style.input}
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Processing..." : "Log in"}
          </Button>
        </form>
      </section>
    </Container>
  );
}
