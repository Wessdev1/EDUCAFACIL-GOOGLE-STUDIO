import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { GraduationCap, Lock, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/set-password")({
  head: () => ({
    meta: [
      { title: "Escolha sua senha — EDUCAFACIL TEA" },
      { name: "description", content: "Defina a senha da sua conta EDUCAFACIL TEA." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SetPasswordPage,
});

const schema = z
  .object({
    password: z
      .string()
      .min(6, "A senha precisa ter no mínimo 6 caracteres")
      .max(72, "A senha deve ter no máximo 72 caracteres"),
    confirm: z.string().min(1, "Confirme a senha"),
  })
  .refine((v) => v.password === v.confirm, {
    message: "As senhas não coincidem",
    path: ["confirm"],
  });

type FieldErrors = { password?: string; confirm?: string };

function SetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setHasSession(!!data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setHasSession(!!session);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const checks = [
    { label: "Mínimo de 6 caracteres", ok: password.length >= 6 },
    { label: "Confirmação igual à senha", ok: confirm.length > 0 && password === confirm },
  ];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    const parsed = schema.safeParse({ password, confirm });
    if (!parsed.success) {
      const fe: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !fe[key]) fe[key] = issue.message;
      }
      setFieldErrors(fe);
      setError("Corrija os campos destacados para continuar.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
      if (error) throw error;
      setDone(true);
      setTimeout(() => navigate({ to: "/" }), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível salvar a senha");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50/50 to-indigo-50/50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-800">
            EDUCAFACIL <span className="text-rose-500">TEA</span>
          </span>
        </Link>

        <div className="rounded-3xl border border-white/70 bg-white/90 backdrop-blur p-8 shadow-[0_20px_60px_-25px_rgba(148,163,184,0.35)]">
          <h1 className="text-2xl font-bold text-slate-900">Escolha sua senha</h1>
          <p className="mt-1 text-sm text-slate-600">
            Defina uma senha com no mínimo 6 caracteres para acessar sua conta.
          </p>

          {!ready ? (
            <div className="mt-8 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-rose-400" />
            </div>
          ) : !hasSession ? (
            <div className="mt-6 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700">
              Link inválido ou expirado. Volte para a página de{" "}
              <Link to="/auth" className="font-semibold underline">
                criar conta
              </Link>{" "}
              e solicite um novo e-mail.
            </div>
          ) : done ? (
            <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-4 text-sm text-emerald-700 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5" />
              Senha salva com sucesso! Redirecionando...
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Nova senha</span>
                <div className="mt-1 relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setFieldErrors((f) => ({ ...f, password: undefined }));
                    }}
                    aria-invalid={!!fieldErrors.password}
                    aria-describedby="password-error password-checks"
                    className={`w-full rounded-xl border bg-white pl-10 pr-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
                      fieldErrors.password
                        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
                        : "border-slate-200 focus:border-rose-400 focus:ring-rose-100"
                    }`}
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>
                {fieldErrors.password && (
                  <p id="password-error" className="mt-1 text-xs text-rose-600">
                    {fieldErrors.password}
                  </p>
                )}
              </label>

              <ul
                id="password-checks"
                className="space-y-1 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2"
              >
                {checks.map((c) => (
                  <li
                    key={c.label}
                    className={`flex items-center gap-2 text-xs ${c.ok ? "text-emerald-600" : "text-slate-500"}`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${c.ok ? "opacity-100" : "opacity-30"}`}
                    />
                    {c.label}
                  </li>
                ))}
              </ul>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Confirmar senha</span>
                <div className="mt-1 relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      setFieldErrors((f) => ({ ...f, confirm: undefined }));
                    }}
                    aria-invalid={!!fieldErrors.confirm}
                    aria-describedby="confirm-error"
                    className={`w-full rounded-xl border bg-white pl-10 pr-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
                      fieldErrors.confirm
                        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
                        : "border-slate-200 focus:border-rose-400 focus:ring-rose-100"
                    }`}
                    placeholder="Repita a senha"
                  />
                </div>
                {fieldErrors.confirm && (
                  <p id="confirm-error" className="mt-1 text-xs text-rose-600">
                    {fieldErrors.confirm}
                  </p>
                )}
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 px-6 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-12px_rgba(244,114,182,0.45)] transition-all hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Salvar senha e entrar
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
