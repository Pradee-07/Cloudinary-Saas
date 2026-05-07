import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <>
      <div className="space-y-3 text-center">
        <span className="inline-flex rounded-full bg-sky-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-sky-200">
          AI SaaS
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Create account
        </h1>
        <p className="text-sm text-slate-400">Sign up to start using AI SaaS today</p>
      </div>
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/home"
        appearance={{
          elements: {
            formButtonPrimary: "bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold rounded-full",
            footerActionLink: "text-sky-400 hover:text-sky-300",
            formFieldInput: "bg-slate-900 border-slate-700 text-white rounded-xl",
          },
          variables: {
            colorPrimary: "#38bdf8",
            colorText: "#0f172a",
            colorBackground: "#ffffff",
            colorInputBackground: "#f8fafc",
            colorInputText: "#0f172a",
          },
        }}
      />
    </>
  );
}
