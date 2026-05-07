import type { ReactNode } from "react";

export const metadata = {
  title: "Authentication | AI SaaS",
  description: "Sign in or sign up to access your AI SaaS dashboard.",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950/95 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 sm:p-10">
          <div className="mx-auto max-w-xl space-y-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
