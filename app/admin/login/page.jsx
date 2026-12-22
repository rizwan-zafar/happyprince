import { login } from "../actions";
import "../admin.css";

export const metadata = { title: "Admin login" };

export default async function Login({ searchParams }) {
  const { error } = await searchParams;
  return (
    <main className="adm-login">
      <div className="adm-login-card">
      <h1>Admin login</h1>
      <p className="muted">Happy Prime Store dashboard</p>
      {error && <p className="notice bad">{error}</p>}
      <form action={login} className="form">
        <label>Email<input type="email" name="email" required autoComplete="username" /></label>
        <label>Password<input type="password" name="password" required autoComplete="current-password" /></label>
        <button className="btn">Log in</button>
      </form>
      </div>
    </main>
  );
}
