import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  ImageRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  PageBreak,
} from "docx";
import type { Question } from "@/data/questions/types";
import { localize, t, SUBJECT_NAMES, type Lang } from "@/lib/i18n";

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function buildWordBlob(opts: {
  lang: Lang;
  subjectId: string;
  year: number;
  teacher: string;
  school?: string;
  className?: string;
  date: string;
  questions: Question[];
  visuals: Record<string, string | undefined>;
  showAnswers?: boolean;
  showTeacherTips?: boolean;
}): Promise<Blob> {
  const {
    lang,
    subjectId,
    year,
    teacher,
    school = "",
    className = "",
    date,
    questions,
    visuals,
    showAnswers = true,
    showTeacherTips = false,
  } = opts;
  const subjName = SUBJECT_NAMES[subjectId]?.[lang] ?? subjectId;
  const yearLabel = lang === "en" ? `Year ${year}` : `${year}º ${lang === "es" ? "año" : "ano"}`;

  const children: (Paragraph | Table)[] = [
    new Paragraph({
      text: t("appName", lang).toUpperCase(),
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      heading: HeadingLevel.TITLE,
      children: [
        new TextRun({ text: `${t("worksheetTitle", lang)} — ${subjName}`, bold: true, size: 44 }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: yearLabel, size: 28, color: "475569" })],
      spacing: { after: 300 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `${t("teacher", lang)}: ${teacher || "—"}    ${t("school", lang)}: ${school || "—"}    ${t("className", lang)}: ${className || "—"}`,
          size: 22,
          color: "64748B",
        }),
      ],
      spacing: { after: 400 },
    }),
  ];

  if (showTeacherTips) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `💡 ${t("teacherTipsTitle", lang)}`,
            bold: true,
            size: 24,
            color: "B45309",
          }),
        ],
        spacing: { before: 200, after: 100 },
      }),
    );
    questions.forEach((q, idx) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${idx + 1}. `, bold: true, size: 20, color: "D97706" }),
            new TextRun({ text: localize(q.teacherNote, lang), size: 20, color: "78350F" }),
          ],
          spacing: { after: 60 },
          indent: { left: 140 },
        }),
      );
    });
    children.push(new Paragraph({ spacing: { after: 200 } }));
  }

  for (let i = 0; i < questions.length; i++) {
    if (i > 0 && i % 5 === 0) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
    }
    const q = questions[i];
    const img = visuals[q.id];
    const cellChildren: Paragraph[] = [
      new Paragraph({
        children: [
          new TextRun({ text: `${i + 1}. `, bold: true, size: 26, color: "3B82F6" }),
          new TextRun({ text: localize(q.statement, lang), bold: true, size: 24 }),
        ],
        spacing: { after: 120 },
      }),
    ];
    q.options?.forEach((opt, idx) => {
      cellChildren.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${String.fromCharCode(97 + idx)}) ${localize(opt, lang)}`,
              size: 22,
            }),
          ],
          indent: { left: 200 },
        }),
      );
    });
    if (showAnswers) {
      cellChildren.push(
        new Paragraph({
          spacing: { before: 120 },
          children: [
            new TextRun({
              text: `✓ ${t("answer", lang)}: ${localize(q.answer, lang)}`,
              size: 20,
              color: "166534",
            }),
          ],
        }),
      );
    }

    cellChildren.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `${t("source", lang)}: ${q.source}`,
            size: 18,
            italics: true,
            color: "94A3B8",
          }),
        ],
      }),
    );

    const rightCells: TableCell[] = [];
    if (img?.startsWith("data:image/")) {
      try {
        const b64 = img.split(",")[1];
        rightCells.push(
          new TableCell({
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new ImageRun({
                    data: b64ToBytes(b64),
                    transformation: { width: 110, height: 110 },
                    type: "png",
                  }),
                ],
              }),
            ],
            borders: noBorders(),
          }),
        );
      } catch {
        /* ignore */
      }
    }

    const row = new TableRow({
      children: [
        new TableCell({
          width: { size: rightCells.length ? 78 : 100, type: WidthType.PERCENTAGE },
          children: cellChildren,
          shading: { type: ShadingType.CLEAR, color: "auto", fill: "F8FAFC" },
          borders: noBorders(),
        }),
        ...rightCells,
      ],
    });

    children.push(new Table({ rows: [row], width: { size: 100, type: WidthType.PERCENTAGE } }));
    children.push(new Paragraph({ text: "", spacing: { after: 200 } }));
  }

  const doc = new Document({ sections: [{ children }] });
  return await Packer.toBlob(doc);
}

function noBorders() {
  const b = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  return { top: b, bottom: b, left: b, right: b, insideHorizontal: b, insideVertical: b };
}
