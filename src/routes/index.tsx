import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pdf } from "@react-pdf/renderer";
import fileSaver from "file-saver";

const saveAs =
  typeof fileSaver === "function"
    ? fileSaver
    : (fileSaver as unknown as { saveAs?: typeof saveAs }).saveAs || fileSaver;
import {
  RefreshCw,
  FileText,
  BookOpen,
  ChevronLeft,
  Loader2,
  Sparkles,
  LayoutDashboard,
  ScrollText,
  CheckCircle2,
  LogOut,
  EyeOff,
  Lightbulb,
  Zap,
  Lock,
  Upload,
  X,
  Globe,
  FileType,
  Shuffle,
  Crown,
  Rocket,
  GraduationCap,
  KeyRound,
  Download,
  Eye,
  Image as ImageIcon,
} from "lucide-react";

import { LANGS, SUBJECT_NAMES, YEAR_LABELS, t, localize, type Lang } from "@/lib/i18n";
import { getQuestions, getMixedQuestions, LOCKED_SUBJECTS, type SubjectId } from "@/data/questions";
import type { Question } from "@/data/questions/types";
import { Worksheet } from "@/lib/pdf/Worksheet";
import { buildWordBlob } from "@/lib/docx/worksheet";

type PickableSubject = SubjectId | "mix";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gerador de apostilas — EDUCAFACIL - TEA" },
      {
        name: "description",
        content:
          "Área do professor: monte apostilas adaptadas para alunos com TEA por ano, matéria e quantidade de questões, com apoio visual e exportação em PDF e Word.",
      },
      { property: "og:title", content: "Gerador de apostilas adaptadas — EDUCAFACIL - TEA" },
      {
        property: "og:description",
        content:
          "Crie apostilas visuais para crianças com autismo em minutos: escolha o ano, a matéria e a quantidade — exporte em PDF ou Word.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://educafacil-tea.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://educafacil-tea.lovable.app/" }],
  }),
  component: Index,
});

const SUBJECTS: { id: SubjectId; emoji: string; color: string }[] = [
  { id: "port", emoji: "📚", color: "from-rose-400 to-pink-500" },
  { id: "mat", emoji: "🔢", color: "from-blue-400 to-indigo-500" },
  { id: "ing", emoji: "🇺🇸", color: "from-sky-400 to-cyan-500" },
  { id: "art", emoji: "🎨", color: "from-fuchsia-400 to-purple-500" },
  { id: "cie", emoji: "🔬", color: "from-emerald-400 to-teal-500" },
  { id: "his", emoji: "🏛️", color: "from-amber-400 to-orange-500" },
  { id: "geo", emoji: "🌍", color: "from-lime-400 to-green-500" },
];

const YEARS = [1, 2, 3, 4, 5];
const PAGE_OPTIONS = [2, 3, 4];

type Tab = "generator" | "curriculum" | "tips";

function Index() {
  const [lang, setLang] = useState<Lang>(
    () =>
      (typeof localStorage !== "undefined" && (localStorage.getItem("eduespecial-lang") as Lang)) ||
      "pt",
  );
  const setLangPersist = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("eduespecial-lang", l);
    } catch (_err) {
      /* ignore */
    }
  };

  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        const session = data?.session;
        const demoEmail =
          typeof localStorage !== "undefined"
            ? localStorage.getItem("educafacil_user_email")
            : null;
        if (session?.user?.email) {
          setEmail(session.user.email);
          setLoggedIn(true);
        } else if (demoEmail) {
          setEmail(demoEmail);
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
          navigate({ to: "/auth" });
        }
        setAuthChecked(true);
      })
      .catch(() => {
        const demoEmail =
          typeof localStorage !== "undefined"
            ? localStorage.getItem("educafacil_user_email")
            : null;
        if (demoEmail) {
          setEmail(demoEmail);
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
          navigate({ to: "/auth" });
        }
        setAuthChecked(true);
      });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      if (session?.user?.email) {
        setEmail(session.user.email);
        setLoggedIn(true);
      } else {
        const demoEmail =
          typeof localStorage !== "undefined"
            ? localStorage.getItem("educafacil_user_email")
            : null;
        if (demoEmail) {
          setEmail(demoEmail);
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
          setIsPro(false);
        }
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const [tab, setTab] = useState<Tab>("generator");
  const [year, setYear] = useState<number | null>(null);
  const [subject, setSubject] = useState<PickableSubject | null>(null);
  const [pages, setPages] = useState<number>(2);
  const [worksheet, setWorksheet] = useState<Question[] | null>(null);
  const [pool, setPool] = useState<Question[]>([]);
  const [visuals, setVisuals] = useState<Record<string, string | undefined>>({});
  const [generating, setGenerating] = useState(false);
  const [teacher, setTeacher] = useState("");
  const [school, setSchool] = useState("");
  const [className, setClassName] = useState("");
  const [showAnswers, setShowAnswers] = useState(true);
  const [showBg, setShowBg] = useState(true);
  const [showTeacherTips, setShowTeacherTips] = useState(false);

  const [showProModal, setShowProModal] = useState(false);
  const [unlockInput, setUnlockInput] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");

  async function handleSignOut() {
    try {
      localStorage.removeItem("educafacil_user_email");
    } catch (_err) {
      /* ignore */
    }
    await supabase.auth.signOut().catch(() => {});
    navigate({ to: "/auth", replace: true });
  }

  function pickSubject(id: PickableSubject) {
    if (id !== "mix" && LOCKED_SUBJECTS.includes(id) && !isPro) {
      setShowProModal(true);
      return;
    }
    setSubject(id);
  }

  function computeAccountCode(mail: string): string {
    const local = (mail.trim().toLowerCase().split("@")[0] ?? "") || "user";
    let hash = 0;
    for (let i = 0; i < local.length; i++) hash = (hash * 31 + local.charCodeAt(i)) >>> 0;
    const base = (local.slice(0, 2) + local.slice(-2) + hash.toString(36))
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    return (base + "PRO").slice(0, 8);
  }

  function tryUnlockPro() {
    const value = unlockInput.trim().toUpperCase();
    if (!generatedCode) {
      if (value === "SOUPRO") {
        setGeneratedCode(computeAccountCode(email));
        setUnlockInput("");
        setUnlockError("");
      } else {
        setUnlockError(t("wrongCode", lang));
      }
      return;
    }
    if (value === generatedCode) {
      setIsPro(true);
      setShowProModal(false);
      setUnlockInput("");
      setUnlockError("");
      setGeneratedCode("");
    } else {
      setUnlockError(t("wrongCode", lang));
    }
  }

  function generate() {
    if (!year || !subject) return;
    setGenerating(true);
    setWorksheet(null);
    setVisuals({});
    setTimeout(() => {
      let rawPool: Question[];
      if (subject === "mix") {
        const mixSubjects: SubjectId[] = isPro
          ? ["port", "mat", "art", "cie", "his", "geo", "ing"]
          : ["port", "mat", "art"];
        rawPool = getMixedQuestions(mixSubjects, year);
      } else {
        rawPool = getQuestions(subject, year);
      }
      // Deduplicar por conteúdo do enunciado (evita repetição na apostila)
      const seen = new Set<string>();
      const dedup: Question[] = [];
      for (const q of rawPool) {
        const key = q.statement.pt.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        dedup.push(q);
      }
      // shuffle
      for (let i = dedup.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [dedup[i], dedup[j]] = [dedup[j], dedup[i]];
      }
      // Quantidade total de questões baseada no número de páginas:
      // 5 questões por página: 2 págs = 10 q | 3 págs = 15 q | 4 págs = 20 q
      const numQuestions = pages * 5;
      const finalPool = dedup;
      if (finalPool.length < numQuestions) {
        const seenIds = new Set(finalPool.map((q) => q.id));
        for (const q of rawPool) {
          if (seenIds.has(q.id)) continue;
          seenIds.add(q.id);
          finalPool.push(q);
          if (finalPool.length >= numQuestions * 2) break;
        }
      }
      setPool(finalPool);
      setWorksheet(finalPool.slice(0, numQuestions));
      setGenerating(false);
    }, 400);
  }

  function reset() {
    setWorksheet(null);
    setVisuals({});
    setPool([]);
  }

  function swapQuestion(idx: number) {
    if (!worksheet) return;
    const usedIds = new Set(worksheet.map((q) => q.id));
    const usedStatements = new Set(worksheet.map((q) => q.statement.pt.trim().toLowerCase()));
    const candidates = pool.filter(
      (q) => !usedIds.has(q.id) && !usedStatements.has(q.statement.pt.trim().toLowerCase()),
    );
    if (candidates.length === 0) {
      alert(
        lang === "en"
          ? "No more unique questions available."
          : lang === "es"
            ? "No hay más preguntas únicas."
            : "Não há mais questões únicas disponíveis.",
      );
      return;
    }
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    const nextArr = [...worksheet];
    const old = nextArr[idx];
    nextArr[idx] = next;
    setWorksheet(nextArr);
    // clear visual of replaced question
    setVisuals((v) => ({ ...v, [old.id]: undefined }));
  }

  function onUploadVisual(q: Question, file: File) {
    const reader = new FileReader();
    reader.onload = () => setVisuals((v) => ({ ...v, [q.id]: reader.result as string }));
    reader.readAsDataURL(file);
  }

  async function exportPdf() {
    if (!worksheet || !subject || !year) return;
    try {
      let blob: Blob;
      try {
        blob = await pdf(
          <Worksheet
            lang={lang}
            subjectId={subject}
            year={year}
            teacher={teacher}
            school={school}
            className={className}
            date=""
            questions={worksheet}
            visuals={visuals}
            showAnswers={showAnswers}
            showBackground={showBg}
            showTeacherTips={showTeacherTips}
          />,
        ).toBlob();
      } catch (fontErr) {
        console.warn("Primary PDF generation failed, retrying with standard font:", fontErr);
        blob = await pdf(
          <Worksheet
            lang={lang}
            subjectId={subject}
            year={year}
            teacher={teacher}
            school={school}
            className={className}
            date=""
            questions={worksheet}
            visuals={visuals}
            showAnswers={showAnswers}
            showBackground={showBg}
            showTeacherTips={showTeacherTips}
            useStandardFont
          />,
        ).toBlob();
      }
      saveAs(blob, `apostila-${subject}-${year}.pdf`);
    } catch (err) {
      console.error("PDF export failed", err);
      alert("Falha ao gerar PDF: " + (err instanceof Error ? err.message : String(err)));
    }
  }

  async function exportWord() {
    if (!worksheet || !subject || !year) return;
    try {
      const blob = await buildWordBlob({
        lang,
        subjectId: subject,
        year,
        teacher,
        school,
        className,
        date: "",
        questions: worksheet,
        visuals,
        showAnswers,
        showTeacherTips,
      });
      saveAs(blob, `apostila-${subject}-${year}.docx`);
    } catch (err) {
      console.error("Word export failed", err);
      alert("Falha ao gerar Word: " + (err instanceof Error ? err.message : String(err)));
    }
  }

  const subjLabel = (id: PickableSubject) =>
    id === "mix" ? t("mixSubject", lang) : SUBJECT_NAMES[id][lang];
  const yearLabel = (y: number) => YEAR_LABELS[lang](y);

  // ---------- AUTH GATE ----------
  if (!authChecked || !loggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-rose-50 flex items-center justify-center px-4">
        <div className="flex items-center gap-2 text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm">{t("loading", lang)}</span>
        </div>
      </div>
    );
  }

  // ---------- APP ----------
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 flex items-center justify-center shadow-xs">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-900 text-base sm:text-lg leading-tight truncate">
                {t("appName", lang)}
                <span className="sr-only"> — Atividades para crianças com autismo</span>
              </h1>
              <p className="text-xs text-slate-500 leading-tight truncate hidden md:block">
                {t("tagline", lang)}
              </p>
            </div>
          </div>

          {/* Navigation Tabs (PC) */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-xl">
            <TabBtn
              active={tab === "generator"}
              onClick={() => setTab("generator")}
              icon={<FileText className="h-4 w-4" />}
              label={t("generator", lang)}
            />
            <TabBtn
              active={tab === "curriculum"}
              onClick={() => setTab("curriculum")}
              icon={<BookOpen className="h-4 w-4" />}
              label={t("curriculum", lang)}
            />
            <TabBtn
              active={tab === "tips"}
              onClick={() => setTab("tips")}
              icon={<Lightbulb className="h-4 w-4" />}
              label={t("tips", lang)}
            />
          </nav>

          {/* Controls: Language, PRO, Logout */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LangSwitcher lang={lang} onChange={setLangPersist} />
            {isPro ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold shadow-xs">
                <Crown className="h-3.5 w-3.5" /> {t("proBadge", lang)}
              </span>
            ) : (
              <button
                onClick={() => setShowProModal(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold shadow-xs hover:shadow-md hover:scale-102 active:scale-98 transition"
              >
                <Crown className="h-3.5 w-3.5" /> {t("proCtaButton", lang)}
              </button>
            )}
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition"
              title={t("logout", lang)}
            >
              <LogOut className="h-4 w-4" />{" "}
              <span className="hidden sm:inline">{t("logout", lang)}</span>
            </button>
          </div>
        </div>

        <div className="md:hidden flex border-t border-slate-100">
          <TabBtn
            mobile
            active={tab === "generator"}
            onClick={() => setTab("generator")}
            icon={<FileText className="h-4 w-4" />}
            label={t("generator", lang)}
          />
          <TabBtn
            mobile
            active={tab === "curriculum"}
            onClick={() => setTab("curriculum")}
            icon={<BookOpen className="h-4 w-4" />}
            label={t("curriculum", lang)}
          />
          <TabBtn
            mobile
            active={tab === "tips"}
            onClick={() => setTab("tips")}
            icon={<Lightbulb className="h-4 w-4" />}
            label={t("tips", lang)}
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {tab === "generator" && (
          <section>
            {!worksheet ? (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <LayoutDashboard className="h-6 w-6 text-indigo-500" />
                    {t("newActivity", lang)}
                  </h2>
                  <p className="text-slate-600 mt-1">{t("chooseYearSubject", lang)}</p>
                </div>

                {!isPro && (
                  <a
                    href="https://checkout.comprasgura.shop/VCCL1O8SCQIQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full mb-6 text-left rounded-2xl p-5 md:p-6 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 shadow-lg hover:shadow-xl transition relative overflow-hidden block"
                  >
                    <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                    <div className="flex items-center gap-4 relative">
                      <div className="h-12 w-12 md:h-14 md:w-14 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center flex-shrink-0">
                        <Crown className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/90 bg-white/20 rounded-full px-2 py-0.5 mb-1">
                          <Rocket className="h-3 w-3" /> {t("proCtaButton", lang)}
                        </div>
                        <h3 className="text-white text-lg md:text-xl font-bold leading-tight">
                          {t("proCtaTitle", lang)}
                        </h3>
                        <p className="text-white/90 text-sm mt-1 leading-snug">
                          {t("proCtaBody", lang)}
                        </p>
                      </div>
                      <div className="hidden md:flex items-center gap-1 text-white font-bold text-sm bg-white/20 rounded-xl px-4 py-2 group-hover:bg-white/30 transition">
                        <Zap className="h-4 w-4" /> {t("proUpgrade", lang)}
                      </div>
                    </div>
                  </a>
                )}

                <Card>
                  <h3 className="font-semibold text-slate-800 mb-3">{t("yearLabel", lang)}</h3>
                  <div className="flex flex-wrap gap-2">
                    {YEARS.map((y) => (
                      <button
                        key={y}
                        onClick={() => setYear(y)}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${year === y ? "bg-indigo-500 text-white border-indigo-500 shadow" : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300"}`}
                      >
                        {yearLabel(y)}
                      </button>
                    ))}
                  </div>
                </Card>

                <Card>
                  <h3 className="font-semibold text-slate-800 mb-3">{t("subjectLabel", lang)}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {SUBJECTS.map((s) => {
                      const isLocked = LOCKED_SUBJECTS.includes(s.id) && !isPro;
                      const isSelected = subject === s.id;
                      return (
                        <button
                          key={s.id}
                          onClick={() => pickSubject(s.id)}
                          className={`relative p-4 rounded-xl border text-left transition ${isSelected ? "border-indigo-500 ring-2 ring-indigo-100 bg-white" : "border-slate-200 bg-white hover:border-indigo-300"}`}
                        >
                          <div
                            className={`h-10 w-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center text-lg mb-2`}
                          >
                            {s.emoji}
                          </div>
                          <div className="font-medium text-slate-800 text-sm">
                            {SUBJECT_NAMES[s.id][lang]}
                          </div>
                          {isLocked && (
                            <div className="absolute top-2 right-2 inline-flex items-center gap-1 h-6 px-2 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                              <Lock className="h-3 w-3" /> PRO
                            </div>
                          )}
                          {isSelected && (
                            <div className="mt-1 flex items-center gap-1 text-xs text-indigo-600">
                              <CheckCircle2 className="h-3 w-3" /> ✓
                            </div>
                          )}
                        </button>
                      );
                    })}
                    {/* Mix subjects card */}
                    <button
                      onClick={() => pickSubject("mix")}
                      className={`relative p-4 rounded-xl border text-left transition ${subject === "mix" ? "border-indigo-500 ring-2 ring-indigo-100 bg-white" : "border-dashed border-slate-300 bg-gradient-to-br from-indigo-50 to-rose-50 hover:border-indigo-400"}`}
                    >
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center text-lg mb-2">
                        🎲
                      </div>
                      <div className="font-medium text-slate-800 text-sm">
                        {t("mixSubject", lang)}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                        {t("mixHint", lang)}
                      </div>
                      {subject === "mix" && (
                        <div className="mt-1 flex items-center gap-1 text-xs text-indigo-600">
                          <CheckCircle2 className="h-3 w-3" /> ✓
                        </div>
                      )}
                    </button>
                  </div>
                </Card>

                <Card>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                    <h3 className="font-semibold text-slate-800">{t("pagesLabel", lang)}</h3>
                    <p className="text-xs text-slate-500 font-normal">{t("pagesHint", lang)}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PAGE_OPTIONS.map((p) => {
                      const qCount = p * 5;
                      const isSelected = pages === p;
                      return (
                        <button
                          key={p}
                          onClick={() => setPages(p)}
                          className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-center ${
                            isSelected
                              ? "bg-indigo-500 text-white border-indigo-500 shadow-sm ring-2 ring-indigo-200"
                              : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                          }`}
                        >
                          <div className="font-bold text-sm">
                            {p} {lang === "en" ? "pages" : lang === "es" ? "páginas" : "páginas"}
                          </div>
                          <div
                            className={`text-xs mt-0.5 ${
                              isSelected ? "text-indigo-100" : "text-slate-500"
                            }`}
                          >
                            {qCount}{" "}
                            {lang === "en"
                              ? "questions total"
                              : lang === "es"
                                ? "preguntas en total"
                                : "questões no total"}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-800">{t("bgOptionLabel", lang)}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {lang === "en"
                          ? "Include faint background illustration in the exported PDF"
                          : lang === "es"
                            ? "Incluir ilustración suave de fondo en el PDF exportado"
                            : "Incluir ilustração suave de fundo nas folhas do PDF (opacidade reduzida)"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBg((s) => !s)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        showBg ? "bg-indigo-600" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          showBg ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        {t("teacherTipsOption", lang)}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {t("teacherTipsOptionHint", lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowTeacherTips((s) => !s)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        showTeacherTips ? "bg-amber-500" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          showTeacherTips ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </Card>

                <button
                  disabled={!year || !subject || generating}
                  onClick={generate}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-rose-500 text-white font-medium shadow hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {generating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> {t("generating", lang)}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" /> {t("generate", lang)}
                    </>
                  )}
                </button>
              </>
            ) : (
              <div>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 mb-4"
                >
                  <ChevronLeft className="h-4 w-4" /> {t("back", lang)}
                </button>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1 min-w-[260px]">
                      <div className="inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium mb-2">
                        <CheckCircle2 className="h-3 w-3" /> {t("ready", lang)}
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        {subjLabel(subject!)} — {yearLabel(year!)}
                      </h2>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          placeholder={t("teacher", lang)}
                          value={teacher}
                          onChange={(e) => setTeacher(e.target.value)}
                          className="text-sm px-3 py-1.5 border border-slate-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                        />
                        <input
                          type="text"
                          placeholder={t("school", lang)}
                          value={school}
                          onChange={(e) => setSchool(e.target.value)}
                          className="text-sm px-3 py-1.5 border border-slate-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                        />
                        <input
                          type="text"
                          placeholder={t("className", lang)}
                          value={className}
                          onChange={(e) => setClassName(e.target.value)}
                          className="text-sm px-3 py-1.5 border border-slate-200 rounded-lg focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setShowTeacherTips((s) => !s)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition ${
                          showTeacherTips
                            ? "border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                        title={
                          showTeacherTips ? t("hideTeacherTips", lang) : t("showTeacherTips", lang)
                        }
                      >
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        {showTeacherTips ? t("showTeacherTips", lang) : t("hideTeacherTips", lang)}
                      </button>
                      <button
                        onClick={() => setShowBg((s) => !s)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition ${showBg ? "border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                        title={showBg ? t("hideBg", lang) : t("showBg", lang)}
                      >
                        <ImageIcon className="h-4 w-4" />
                        {showBg ? t("showBg", lang) : t("hideBg", lang)}
                      </button>
                      <button
                        onClick={() => setShowAnswers((s) => !s)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition ${showAnswers ? "border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                      >
                        {showAnswers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        {showAnswers ? t("hideAnswers", lang) : t("showAnswers", lang)}
                      </button>
                      <button
                        onClick={generate}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-slate-200 hover:bg-slate-50"
                      >
                        <RefreshCw className="h-4 w-4" /> {t("regenerate", lang)}
                      </button>
                      <button
                        onClick={exportWord}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50"
                      >
                        <FileType className="h-4 w-4" /> {t("downloadWord", lang)}
                      </button>
                      <button
                        onClick={exportPdf}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg bg-gradient-to-r from-indigo-600 to-rose-500 text-white hover:shadow-lg transition"
                      >
                        <Download className="h-4 w-4" /> {t("downloadPdf", lang)}
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <ScrollText className="h-4 w-4 text-indigo-500" /> {worksheet.length}{" "}
                      {t("question", lang)}(s)
                    </h3>
                    {worksheet.map((q, i) => (
                      <QuestionCard
                        key={q.id}
                        q={q}
                        idx={i}
                        lang={lang}
                        showAnswer={showAnswers}
                        visual={visuals[q.id]}
                        onUpload={(f) => onUploadVisual(q, f)}
                        onRemove={() => setVisuals((v) => ({ ...v, [q.id]: undefined }))}
                        onSwap={() => swapQuestion(i)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {tab === "curriculum" && <CurriculumTab lang={lang} />}
        {tab === "tips" && <TipsTab lang={lang} />}
      </main>

      <footer className="text-center text-xs text-slate-500 py-6">{t("footer", lang)}</footer>

      {/* Pro upgrade modal */}
      {showProModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={() => setShowProModal(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-6 text-white">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
              <div className="flex items-center gap-3 relative">
                <div className="h-12 w-12 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center">
                  <Crown className="h-7 w-7 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                    EDUCAFACIL PRO
                  </div>
                  <h3 className="font-bold text-xl leading-tight">{t("proCtaTitle", lang)}</h3>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 mb-4">{t("proCtaBody", lang)}</p>
              <ul className="text-sm text-slate-800 space-y-2 mb-5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />{" "}
                  <span>{t("proBenefit1", lang)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />{" "}
                  <span>{t("proBenefit2", lang)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />{" "}
                  <span>{t("proBenefit3", lang)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />{" "}
                  <span>{t("proBenefit4", lang)}</span>
                </li>
              </ul>
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 mb-4">
                <label className="flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-wider mb-1.5">
                  <KeyRound className="h-3.5 w-3.5" /> {t("unlockCodeLabel", lang)}
                </label>
                {generatedCode && (
                  <p className="text-xs text-slate-600 mb-2">{t("unlockHintStep2", lang)}</p>
                )}
                {generatedCode && (
                  <div className="mb-3 rounded-lg bg-white border border-amber-300 p-3 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1">
                      {t("yourCode", lang)}
                    </div>
                    <div className="text-2xl font-mono font-bold tracking-widest text-slate-900 select-all">
                      {generatedCode}
                    </div>
                  </div>
                )}
                <input
                  type="text"
                  value={unlockInput}
                  onChange={(e) => {
                    setUnlockInput(e.target.value);
                    setUnlockError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") tryUnlockPro();
                  }}
                  placeholder=""
                  className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none text-sm tracking-widest font-mono uppercase"
                  maxLength={12}
                  autoFocus
                />
                {unlockError && <p className="text-xs text-rose-600 mt-1.5">{unlockError}</p>}
              </div>
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setShowProModal(false);
                    setGeneratedCode("");
                    setUnlockInput("");
                    setUnlockError("");
                  }}
                  className="px-4 py-2.5 text-sm rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  {t("cancel", lang)}
                </button>
                <button
                  onClick={tryUnlockPro}
                  disabled={!unlockInput.trim()}
                  className="flex-1 sm:flex-none px-5 py-2.5 text-sm rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition inline-flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Crown className="h-4 w-4" />{" "}
                  {generatedCode ? t("unlock", lang) : t("generateCode", lang)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- subcomponents ---------- */

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      {children}
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  icon,
  label,
  mobile,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  mobile?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition ${mobile ? "flex-1 justify-center border-b-2" : "rounded-lg"} ${active ? (mobile ? "border-indigo-500 text-indigo-600" : "bg-indigo-50 text-indigo-700") : mobile ? "border-transparent text-slate-600" : "text-slate-600 hover:bg-slate-100"}`}
    >
      {icon}
      {label}
    </button>
  );
}

function LangSwitcher({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center gap-1 bg-slate-100 rounded-lg p-1">
      <Globe className="h-3.5 w-3.5 text-slate-500 ml-1" />
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => onChange(l.code)}
          className={`px-2 py-0.5 rounded text-xs font-medium transition ${lang === l.code ? "bg-white shadow text-slate-900" : "text-slate-500 hover:text-slate-800"}`}
          title={l.label}
        >
          {l.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function QuestionCard({
  q,
  idx,
  lang,
  showAnswer,
  visual,
  onUpload,
  onRemove,
  onSwap,
}: {
  q: Question;
  idx: number;
  lang: Lang;
  showAnswer: boolean;
  visual?: string;
  onUpload: (f: File) => void;
  onRemove: () => void;
  onSwap: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div className="p-4 md:p-5 rounded-xl border border-slate-100 bg-slate-50">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-3 sm:contents">
          <div className="flex-shrink-0">
            <span className="inline-flex h-8 w-8 rounded-full bg-indigo-500 text-white text-sm font-bold font-bubbly items-center justify-center">
              {idx + 1}
            </span>
          </div>
        </div>
        <div className="flex-1 min-w-0 order-3 sm:order-none">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h4 className="font-normal text-slate-900 leading-relaxed min-w-0 flex-1 font-bubbly">
              <span className="text-xl mr-1">{q.emoji}</span>
              {localize(q.statement, lang)}
            </h4>
            <button
              onClick={onSwap}
              title={t("swapQuestion", lang)}
              aria-label={t("swapQuestion", lang)}
              className="flex-shrink-0 text-xs inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-white hover:border-indigo-300 hover:text-indigo-700"
            >
              <Shuffle className="h-3 w-3" aria-hidden="true" />{" "}
              <span className="hidden sm:inline">{t("swapQuestion", lang)}</span>
            </button>
          </div>
          {q.options && (
            <ul className="mt-2 space-y-1">
              {q.options.map((o, i) => (
                <li key={i} className="text-sm text-slate-700">
                  <span className="inline-flex h-5 w-5 rounded-full bg-white border border-slate-300 text-xs items-center justify-center mr-2">
                    {String.fromCharCode(97 + i)}
                  </span>
                  {localize(o, lang)}
                </li>
              ))}
            </ul>
          )}
          {showAnswer ? (
            <div className="mt-3 flex items-start gap-2 text-xs">
              <span className="inline-flex px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
                ✓ {t("answer", lang)}: {localize(q.answer, lang)}
              </span>
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">
                <EyeOff className="h-3 w-3" /> {t("hideAnswers", lang)}
              </span>
            </div>
          )}
          <p className="mt-1 text-xs text-slate-500 italic break-words">
            {t("source", lang)}: {q.source}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            💡 <strong>{t("teacherNote", lang)}:</strong> {localize(q.teacherNote, lang)}
          </p>
        </div>
        <div className="flex-shrink-0 w-full sm:w-32 order-2 sm:order-none">
          {visual ? (
            <div className="relative">
              <img
                src={visual}
                alt=""
                className="w-full h-32 sm:h-28 object-contain rounded-lg border border-slate-200 bg-white"
              />
              <button
                onClick={onRemove}
                aria-label="Remover imagem visual"
                className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="w-full h-32 sm:h-28 rounded-lg border border-dashed border-slate-300 bg-white flex items-center justify-center text-3xl">
              {q.emoji}
            </div>
          )}
          <div className="mt-2">
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full text-xs inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              <Upload className="h-3 w-3" />{" "}
              <span className="truncate">{t("uploadVisual", lang)}</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CurriculumTab({ lang }: { lang: Lang }) {
  const rows = useMemo(
    () =>
      YEARS.map((y) => ({
        year: y,
        subjects: SUBJECTS.map((s) => ({ id: s.id, count: getQuestions(s.id, y).length })),
      })),
    [],
  );
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6">
        <BookOpen className="h-6 w-6 text-indigo-500" /> {t("curriculumTitle", lang)}
      </h2>
      <div className="grid md:grid-cols-3 gap-4">
        {rows.map((r) => (
          <div key={r.year} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">{YEAR_LABELS[lang](r.year)}</h3>
            <ul className="space-y-1.5">
              {r.subjects.map((s) => (
                <li key={s.id} className="flex items-center justify-between text-sm text-slate-700">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />{" "}
                    {SUBJECT_NAMES[s.id][lang]}
                  </span>
                  <span className="text-xs text-slate-400">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function TipsTab({ lang }: { lang: Lang }) {
  const tips = [
    {
      pt: ["Rotinas visuais", "Use pictogramas para antecipar as atividades — reduz ansiedade."],
      es: ["Rutinas visuales", "Usa pictogramas para anticipar actividades."],
      en: ["Visual routines", "Use pictograms to preview daily activities."],
    },
    {
      pt: ["Instruções curtas", "Divida comandos em passos únicos."],
      es: ["Instrucciones cortas", "Divide en pasos únicos."],
      en: ["Short instructions", "Break commands into single steps."],
    },
    {
      pt: ["Reforço positivo", "Celebre pequenas conquistas com feedback específico."],
      es: ["Refuerzo positivo", "Celebra los pequeños logros."],
      en: ["Positive reinforcement", "Celebrate small wins specifically."],
    },
    {
      pt: ["Ambiente sensorial", "Ofereça fones, luz suave e um canto calmo."],
      es: ["Ambiente sensorial", "Ofrece audífonos y un rincón tranquilo."],
      en: ["Sensory environment", "Provide headphones and a calm corner."],
    },
  ];
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6">
        <Lightbulb className="h-6 w-6 text-amber-500" /> {t("tipsTitle", lang)}
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {tips.map((tp, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-1">{tp[lang][0]}</h3>
            <p className="text-slate-700 text-sm leading-relaxed">{tp[lang][1]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
