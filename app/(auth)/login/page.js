import { LoginForm } from "@/components/auth/LoginForm";
import { LoginRedirect } from "@/components/auth/LoginRedirect";

export const metadata = {
  title: "Login | Golden Dragon CS",
};

export default function LoginPage() {
  return (
    <LoginRedirect>
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 gd-sidebar-pattern">
      <div className="w-full max-w-md gd-card gd-gold-border p-8 shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-4xl">🐉</span>
          <h1 className="mt-3 text-2xl font-bold text-amber-400">Golden Dragon CS</h1>
          <p className="text-sm text-zinc-500 mt-1">Premium Casino Support Portal</p>
        </div>
        <LoginForm />
        <p className="text-center text-xs text-zinc-600 mt-6">
          Demo: any email & password works
        </p>
      </div>
    </div>
    </LoginRedirect>
  );
}
