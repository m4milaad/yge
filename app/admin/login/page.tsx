import '../(workspace)/admin.css';
import { login } from '../actions';
export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="wrap section admin-login">
      <form action={login} className="stock max-w-md mx-auto p-7 grid gap-5">
        <h1 className="text-3xl">Admin sign in</h1>
        <label>
          Email
          <input className="field" name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            className="field"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p role="alert">Sign-in failed. Check your admin credentials.</p>}
        <button className="btn btn-primary justify-self-start">Sign in</button>
      </form>
    </main>
  );
}
