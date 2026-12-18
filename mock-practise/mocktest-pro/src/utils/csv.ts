import type {
  Chapter,
  CsvValidatedRow,
  DifficultyLevel,
  Question,
  Subject,
  Topic,
} from '@/types';

export const SAMPLE_CSV_TEMPLATE = [
  'subject,chapter,topic,question,option_a,option_b,option_c,option_d,correct_option,explanation,difficulty',
  '"Physics","Electricity & Circuits","Series-Parallel Resistor Networks","Two 4 ohm resistors connected in parallel have what equivalent resistance?","2 ohm","8 ohm","4 ohm","16 ohm","A","For identical resistors in parallel, Req = R / 2 = 4 / 2 = 2 ohm.","Foundation"',
  '"Mathematics","Algebra & Quadratics","Systems & Inequalities","If 2x - 4 = 10, what is the value of x?","7","3","5","14","A","Adding 4 gives 2x = 14, so x = 7.","Foundation"',
].join('\n');

export const SAMPLE_CSV_VALIDATION_DEMO = [
  'subject,chapter,topic,question,option_a,option_b,option_c,option_d,correct_option,explanation,difficulty',
  '"Physics","Mechanics & Motion","Projectile & Linear Motion","A car accelerates uniformly from rest at 3 m/s² for 4 seconds. What is its final velocity?","12 m/s","7 m/s","24 m/s","6 m/s","A","Using v = u + at with u = 0, v = 3 × 4 = 12 m/s.","Foundation"',
  '"Mathematics","Calculus & Derivatives","Derivative Rules & Extrema","What is the derivative of f(x) = 5x² with respect to x?","10x","5x","10x²","25x","A","By the power rule, d/dx(5x²) = 10x.","Foundation"',
  '"Physics","Mechanics & Motion","Projectile & Linear Motion","","10 m/s","20 m/s","30 m/s","40 m/s","B","Missing question text should trigger validation error.","Foundation"',
  '"Mathematics","Algebra & Quadratics","Systems & Inequalities","Solve for y: 3y = 18","6","5","","9","A","Missing option C triggers missing answer option error.","Foundation"',
  '"Physics","Optics & Waves","Convex & Concave Lenses","Which optical device converges parallel light rays to a focal point?","Convex lens","Plane mirror","Diverging prism","Opaque screen","Z","Invalid correct option Z should fail.","Foundation"',
  '"Astrology","Zodiac Charts","Horoscopes","Which sign is ruled by Mars?","Aries","Taurus","Gemini","Cancer","A","Unknown subject/chapter/topic should fail validation.","Foundation"',
  '"Mathematics","Algebra & Quadratics","Systems & Inequalities","If 3x + 2y = 19 and x - y = 3, what is the value of x + y?","7","8","9","11","A","Duplicate of existing question bank entry.","Foundation"',
].join('\n');

export function parseCsvMatrix(raw: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < normalized.length; i += 1) {
    const char = normalized[i];
    const nextChar = normalized[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentCell += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentCell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (char === '\n') {
      currentRow.push(currentCell.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  currentRow.push(currentCell.trim());
  if (currentRow.some((cell) => cell.length > 0)) {
    rows.push(currentRow);
  }

  return rows;
}

export function validateCsvImport(params: {
  rawCsv: string;
  subjects: Subject[];
  chapters: Chapter[];
  topics: Topic[];
  existingQuestions: Question[];
  allowedSubjectIds?: string[];
}): CsvValidatedRow[] {
  const { rawCsv, subjects, chapters, topics, existingQuestions, allowedSubjectIds } = params;
  const matrix = parseCsvMatrix(rawCsv);
  if (matrix.length < 2) {
    return [];
  }

  const headers = matrix[0].map((h) => h.toLowerCase().trim());
  const colIndex = (name: string) => headers.indexOf(name);

  const idxSubject = colIndex('subject');
  const idxChapter = colIndex('chapter');
  const idxTopic = colIndex('topic');
  const idxQuestion = colIndex('question');
  const idxOptA = colIndex('option_a');
  const idxOptB = colIndex('option_b');
  const idxOptC = colIndex('option_c');
  const idxOptD = colIndex('option_d');
  const idxOptExtra = colIndex('option_e');
  const idxCorrect = colIndex('correct_option');
  const idxExplanation = colIndex('explanation');
  const idxDifficulty = colIndex('difficulty');

  const existingPrompts = new Set(
    existingQuestions.map((q) => q.prompt.trim().toLowerCase())
  );
  const seenPromptsInFile = new Set<string>();

  const results: CsvValidatedRow[] = [];

  for (let r = 1; r < matrix.length; r += 1) {
    const row = matrix[r];
    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');

    const subjectName = get(idxSubject);
    const chapterName = get(idxChapter);
    const topicName = get(idxTopic);
    const prompt = get(idxQuestion);
    const optA = get(idxOptA);
    const optB = get(idxOptB);
    const optC = get(idxOptC);
    const optD = get(idxOptD);
    const optE = get(idxOptExtra);
    const correctOptionLetter = get(idxCorrect).toUpperCase();
    const explanation = get(idxExplanation);
    const rawDifficulty = get(idxDifficulty);

    const optionsList = [optA, optB, optC, optD].filter((o) => o.length > 0);
    if (optE.length > 0) {
      optionsList.push(optE);
    }

    const errors: string[] = [];

    if (!prompt) {
      errors.push('Missing question text');
    }

    if (optionsList.length !== 4) {
      if (optionsList.length < 4) {
        errors.push(`Expected 4 non-empty options, found ${optionsList.length}`);
      } else {
        errors.push(`More than 4 options provided (${optionsList.length})`);
      }
    }

    if (!optA || !optB || !optC || !optD) {
      if (optionsList.length === 4) {
        errors.push('Missing required answer option column');
      }
    }

    let correctIndex: 0 | 1 | 2 | 3 | null = null;
    if (correctOptionLetter === 'A' || correctOptionLetter === '1') correctIndex = 0;
    else if (correctOptionLetter === 'B' || correctOptionLetter === '2') correctIndex = 1;
    else if (correctOptionLetter === 'C' || correctOptionLetter === '3') correctIndex = 2;
    else if (correctOptionLetter === 'D' || correctOptionLetter === '4') correctIndex = 3;
    else {
      errors.push(`Invalid correct answer "${correctOptionLetter || '(empty)'}" — must be A, B, C, or D`);
    }

    const matchedSubject = subjects.find(
      (s) => s.name.toLowerCase() === subjectName.toLowerCase() || s.code.toLowerCase() === subjectName.toLowerCase()
    );
    if (!matchedSubject) {
      errors.push(`Unknown subject "${subjectName || '(empty)'}"`);
    } else if (allowedSubjectIds && !allowedSubjectIds.includes(matchedSubject.id)) {
      errors.push(`Not assigned to subject "${matchedSubject.name}"`);
    }

    const matchedChapter = matchedSubject
      ? chapters.find(
          (c) =>
            c.subjectId === matchedSubject.id &&
            c.name.toLowerCase() === chapterName.toLowerCase()
        )
      : undefined;
    if (matchedSubject && !matchedChapter) {
      errors.push(`Unknown chapter "${chapterName || '(empty)'}" in ${matchedSubject.name}`);
    }

    const matchedTopic = matchedChapter
      ? topics.find(
          (t) =>
            t.chapterId === matchedChapter.id &&
            t.name.toLowerCase() === topicName.toLowerCase()
        )
      : undefined;
    if (matchedChapter && !matchedTopic) {
      errors.push(`Unknown topic "${topicName || '(empty)'}" in ${matchedChapter.name}`);
    }

    const normalizedPrompt = prompt.toLowerCase();
    if (prompt) {
      if (existingPrompts.has(normalizedPrompt)) {
        errors.push('Duplicate question already exists in Question Bank');
      } else if (seenPromptsInFile.has(normalizedPrompt)) {
        errors.push('Duplicate question repeated inside CSV file');
      }
      seenPromptsInFile.add(normalizedPrompt);
    }

    const validDifficulties: DifficultyLevel[] = ['Foundation', 'Intermediate', 'Exam-Ready'];
    const difficulty: DifficultyLevel = validDifficulties.includes(rawDifficulty as DifficultyLevel)
      ? (rawDifficulty as DifficultyLevel)
      : 'Intermediate';

    results.push({
      rowNumber: r,
      subjectName,
      chapterName,
      topicName,
      prompt,
      options: [optA, optB, optC, optD],
      correctOptionLetter,
      correctIndex,
      explanation: explanation || 'No explanation provided.',
      difficulty,
      errors,
      isValid: errors.length === 0,
      resolvedSubjectId: matchedSubject?.id,
      resolvedChapterId: matchedChapter?.id,
      resolvedTopicId: matchedTopic?.id,
    });
  }

  return results;
}

export function generateErrorReportCsv(rows: CsvValidatedRow[]): string {
  const failed = rows.filter((r) => !r.isValid);
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const header = 'row_number,subject,chapter,topic,question,correct_option,validation_errors';
  const body = failed.map((r) =>
    [
      String(r.rowNumber),
      escape(r.subjectName),
      escape(r.chapterName),
      escape(r.topicName),
      escape(r.prompt),
      escape(r.correctOptionLetter),
      escape(r.errors.join('; ')),
    ].join(',')
  );
  return [header, ...body].join('\n');
}

export function downloadCsvFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
