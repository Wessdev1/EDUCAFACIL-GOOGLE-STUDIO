import { Document, Page, Text, View, StyleSheet, Image, Font } from "@react-pdf/renderer";
import type { Question } from "@/data/questions/types";
import { localize, type Lang } from "@/lib/i18n";
import { t, SUBJECT_NAMES } from "@/lib/i18n";
import bgWatermark from "@/assets/images/jungle_bg_1784931511905.jpg";

if (typeof window !== "undefined") {
  try {
    let base = "";
    if (
      window.location.origin &&
      window.location.origin !== "null" &&
      window.location.origin !== "opaque" &&
      window.location.protocol.startsWith("http")
    ) {
      base = window.location.origin.replace(/\/$/, "");
    }

    const regUrl = base
      ? `${base}/fonts/DynaPuff-Regular.ttf`
      : "https://cdn.jsdelivr.net/fontsource/fonts/dynapuff@latest/latin-400-normal.ttf";
    const boldUrl = base
      ? `${base}/fonts/DynaPuff-Bold.ttf`
      : "https://cdn.jsdelivr.net/fontsource/fonts/dynapuff@latest/latin-700-normal.ttf";

    Font.register({
      family: "BubblySoda",
      fonts: [
        { src: regUrl, fontWeight: 400 },
        { src: regUrl, fontWeight: 400, fontStyle: "italic" },
        { src: boldUrl, fontWeight: 700 },
        { src: boldUrl, fontWeight: 700, fontStyle: "italic" },
      ],
    });
  } catch (err) {
    console.warn("Could not register custom font for PDF:", err);
  }
}

const getStyles = (fontFamily = "BubblySoda") =>
  StyleSheet.create({
    page: {
      padding: 22,
      fontSize: 11,
      color: "#1F2937",
      backgroundColor: "#FFFFFF",
      fontFamily,
    },

    bgImage: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      opacity: 0.04,
      objectFit: "cover",
    },

    cover: { flex: 1, justifyContent: "center", alignItems: "center", padding: 30 },
    coverBadge: {
      backgroundColor: "#E8F1FF",
      color: "#1E3A8A",
      padding: "5 12",
      borderRadius: 14,
      fontSize: 10,
      fontWeight: 700,
      fontFamily,
      marginBottom: 16,
    },
    coverTitle: {
      fontSize: 24,
      fontWeight: 700,
      fontFamily,
      textAlign: "center",
      color: "#0F172A",
      marginBottom: 6,
    },
    coverSubtitle: { fontSize: 14, color: "#475569", textAlign: "center", marginBottom: 30 },
    coverMeta: { fontSize: 11, color: "#475569", marginTop: 4 },
    coverFooter: {
      position: "absolute",
      bottom: 26,
      left: 26,
      right: 26,
      textAlign: "center",
      fontSize: 9,
      color: "#94A3B8",
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
      paddingBottom: 6,
      borderBottom: "1px solid #E2E8F0",
    },
    headerTitle: { fontSize: 12, fontWeight: 700, fontFamily, color: "#0F172A" },
    headerMeta: { fontSize: 9, color: "#64748B" },
    teacherBar: {
      marginBottom: 10,
      padding: 8,
      backgroundColor: "#EEF4FF",
      borderRadius: 8,
      border: "1px solid #C7D9F8",
    },
    teacherBarTitle: {
      fontSize: 10,
      fontWeight: 700,
      fontFamily,
      color: "#1E3A8A",
      marginBottom: 4,
      letterSpacing: 0.5,
    },
    teacherRow: { flexDirection: "row", gap: 10, marginTop: 2 },
    teacherField: {
      flex: 1,
      fontSize: 9,
      color: "#334155",
      borderBottom: "1px solid #94A3B8",
      paddingBottom: 1,
    },
    teacherFieldLabel: { fontSize: 7.5, color: "#64748B", marginBottom: 1 },
    qBlock: {
      marginBottom: 10,
      padding: 9,
      backgroundColor: "#F8FAFC",
      borderRadius: 8,
      borderLeft: "4px solid #3B82F6",
    },
    qRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
    qNum: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: "#3B82F6",
      color: "#FFFFFF",
      fontWeight: 700,
      fontFamily,
      fontSize: 12,
      textAlign: "center",
      paddingTop: 5,
    },
    qBody: { flex: 1 },
    qStatement: {
      fontSize: 11.5,
      fontWeight: 400,
      fontFamily,
      color: "#0F172A",
      marginBottom: 5,
      lineHeight: 1.35,
    },
    qOption: { fontSize: 10.5, color: "#334155", marginTop: 3, marginLeft: 6, lineHeight: 1.3 },
    qAnswer: {
      marginTop: 6,
      padding: 5,
      backgroundColor: "#E7F7EE",
      borderRadius: 6,
      fontSize: 9.5,
      color: "#166534",
    },
    qSource: { marginTop: 4, fontSize: 8.5, color: "#94A3B8", fontStyle: "italic" },
    qImage: {
      width: 75,
      height: 75,
      borderRadius: 6,
      marginLeft: 8,
      objectFit: "contain",
      backgroundColor: "#FFFFFF",
    },
    footer: {
      position: "absolute",
      bottom: 14,
      left: 26,
      right: 26,
      textAlign: "center",
      fontSize: 8.5,
      color: "#94A3B8",
    },
    tipsBox: {
      marginBottom: 10,
      padding: 8,
      backgroundColor: "#FFFBEB",
      borderRadius: 8,
      border: "1px solid #FCD34D",
    },
    tipsBoxTitle: {
      fontSize: 9.5,
      fontWeight: 700,
      fontFamily,
      color: "#92400E",
      marginBottom: 3,
    },
    tipsBoxSubtitle: {
      fontSize: 8,
      color: "#B45309",
      marginBottom: 5,
    },
    tipRow: {
      marginBottom: 3,
      padding: 3,
      backgroundColor: "#FFFFFF",
      borderRadius: 4,
    },
    tipRowText: {
      fontSize: 7.5,
      color: "#78350F",
      lineHeight: 1.25,
    },
    tipRowNum: {
      fontWeight: 700,
      fontFamily,
      color: "#D97706",
    },
  });

export interface WorksheetProps {
  lang: Lang;
  subjectId: string;
  year: number;
  teacher: string;
  date: string;
  questions: Question[];
  visuals: Record<string, string | undefined>;
  showAnswers?: boolean;
  showBackground?: boolean;
  showTeacherTips?: boolean;
  school?: string;
  className?: string;
  useStandardFont?: boolean;
}

export function Worksheet({
  lang,
  subjectId,
  year,
  teacher,
  date,
  questions,
  visuals,
  showAnswers = true,
  showBackground = true,
  showTeacherTips = false,
  school = "",
  className = "",
  useStandardFont = false,
}: WorksheetProps) {
  const styles = getStyles(useStandardFont ? "Helvetica" : "BubblySoda");
  const subjName = SUBJECT_NAMES[subjectId]?.[lang] ?? subjectId;
  const yearLabel = lang === "en" ? `Year ${year}` : `${year}º ${lang === "es" ? "año" : "ano"}`;
  const title = `${t("worksheetTitle", lang)} — ${subjName}`;

  // Paginação exata: 5 questões por página.
  // 2 págs = 10 q | 3 págs = 15 q | 4 págs = 20 q.
  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {showBackground && <Image src={bgWatermark} style={styles.bgImage} fixed />}

        <View style={styles.header} fixed>
          <Text style={styles.headerTitle}>
            {subjName} • {yearLabel}
          </Text>
          <Text style={styles.headerMeta}>{teacher || "—"}</Text>
        </View>

        {/* Teacher identification bar — first page only */}
        <View style={styles.teacherBar}>
          <Text style={styles.teacherBarTitle}>
            {t("appName", lang).toUpperCase()} • {subjName.toUpperCase()} —{" "}
            {yearLabel.toUpperCase()}
          </Text>
          <View style={styles.teacherRow}>
            <View style={{ flex: 2 }}>
              <Text style={styles.teacherFieldLabel}>{t("teacher", lang)}</Text>
              <Text style={styles.teacherField}>{teacher || " "}</Text>
            </View>
            <View style={{ flex: 2 }}>
              <Text style={styles.teacherFieldLabel}>{t("school", lang)}</Text>
              <Text style={styles.teacherField}>{school || " "}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.teacherFieldLabel}>{t("className", lang)}</Text>
              <Text style={styles.teacherField}>{className || " "}</Text>
            </View>
          </View>
          <View style={[styles.teacherRow, { marginTop: 8 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.teacherFieldLabel}>{t("studentName", lang)}</Text>
              <Text style={styles.teacherField}> </Text>
            </View>
          </View>
        </View>

        {showTeacherTips && (
          <View style={styles.tipsBox} wrap={false}>
            <Text style={styles.tipsBoxTitle}>💡 {t("teacherTipsTitle", lang).toUpperCase()}</Text>
            <Text style={styles.tipsBoxSubtitle}>{t("teacherTipsSubtitle", lang)}</Text>
            {questions.map((q, idx) => (
              <View key={`tip-${q.id}`} style={styles.tipRow}>
                <Text style={styles.tipRowText}>
                  <Text style={styles.tipRowNum}>{idx + 1}. </Text>
                  {localize(q.teacherNote, lang)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {questions.map((q, idx) => {
          const img = visuals[q.id];
          const shouldBreak = idx > 0 && idx % 5 === 0;
          return (
            <View key={q.id} style={styles.qBlock} wrap={false} break={shouldBreak}>
              <View style={styles.qRow}>
                <Text style={styles.qNum}>{idx + 1}</Text>
                <View style={styles.qBody}>
                  <Text style={styles.qStatement}>{localize(q.statement, lang)}</Text>
                  {q.options?.map((opt, i) => (
                    <Text key={i} style={styles.qOption}>
                      {String.fromCharCode(97 + i)}) {localize(opt, lang)}
                    </Text>
                  ))}
                  {showAnswers && (
                    <Text style={styles.qAnswer}>
                      ✓ {t("answer", lang)}: {localize(q.answer, lang)}
                    </Text>
                  )}
                  <Text style={styles.qSource}>
                    {t("source", lang)}: {q.source}
                  </Text>
                </View>
                {img ? <Image src={img} style={styles.qImage} /> : null}
              </View>
            </View>
          );
        })}

        <Text
          style={styles.footer}
          render={({ pageNumber, totalPages }) =>
            `${t("page", lang)} ${pageNumber} / ${totalPages}`
          }
          fixed
        />
      </Page>
    </Document>
  );
}
