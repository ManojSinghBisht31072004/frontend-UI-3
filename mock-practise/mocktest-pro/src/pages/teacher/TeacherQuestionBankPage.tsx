import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Edit3,
  Plus,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';
import type { CsvValidatedRow, DifficultyLevel, Question } from '@/types';
import {
  downloadCsvFile,
  generateErrorReportCsv,
  SAMPLE_CSV_TEMPLATE,
  SAMPLE_CSV_VALIDATION_DEMO,
  validateCsvImport,
} from '@/utils/csv';

interface QuestionFormState {
  id?: string;
  subjectId: string;
  chapterId: string;
  topicId: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: DifficultyLevel;
  imageUrl: string;
  isActive: boolean;
}

export const TeacherQuestionBankPage: React.FC = () => {
  const {
    currentUser,
    subjects,
    chapters,
    topics,
    questions,
    addQuestion,
    updateQuestion,
    toggleQuestionActive,
    importValidQuestions,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'bank' | 'csv'>('bank');

  const assignedSubjects = subjects.filter((s) =>
    currentUser.assignedSubjectIds.includes(s.id)
  );
  const assignedIds = new Set(assignedSubjects.map((s) => s.id));

  // Question Bank filters
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Question Editor modal state
  const [editorOpen, setEditorOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState<QuestionFormState>({
    subjectId: assignedSubjects[0]?.id ?? '',
    chapterId: '',
    topicId: '',
    prompt: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
    difficulty: 'Intermediate',
    imageUrl: '',
    isActive: true,
  });

  // CSV Import state
  const [csvFileName, setCsvFileName] = useState<string>('');
  const [csvRows, setCsvRows] = useState<CsvValidatedRow[]>([]);
  const [importFeedback, setImportFeedback] = useState<string>('');

  const scopedQuestions = questions.filter((q) => assignedIds.has(q.subjectId));

  const filterChapters = chapters.filter((c) =>
    subjectFilter === 'all' ? assignedIds.has(c.subjectId) : c.subjectId === subjectFilter
  );
  const filterTopics = topics.filter((t) =>
    chapterFilter === 'all'
      ? filterChapters.some((c) => c.id === t.chapterId)
      : t.chapterId === chapterFilter
  );

  const visibleQuestions = scopedQuestions.filter((q) => {
    if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
    if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
    if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
    if (statusFilter === 'active' && !q.isActive) return false;
    if (statusFilter === 'inactive' && q.isActive) return false;
    if (
      searchQuery.trim() &&
      !q.prompt.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const openNewQuestionModal = () => {
    const defSub = assignedSubjects[0]?.id ?? '';
    const defCh = chapters.find((c) => c.subjectId === defSub)?.id ?? '';
    const defTop = topics.find((t) => t.chapterId === defCh)?.id ?? '';
    setFormError('');
    setForm({
      subjectId: defSub,
      chapterId: defCh,
      topicId: defTop,
      prompt: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
      difficulty: 'Intermediate',
      imageUrl: '',
      isActive: true,
    });
    setEditorOpen(true);
  };

  const openEditQuestionModal = (q: Question) => {
    setFormError('');
    setForm({
      id: q.id,
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      topicId: q.topicId,
      prompt: q.prompt,
      options: [...q.options] as [string, string, string, string],
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      difficulty: q.difficulty,
      imageUrl: q.imageUrl ?? '',
      isActive: q.isActive,
    });
    setEditorOpen(true);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subjectId || !form.chapterId || !form.topicId) {
      setFormError('Please select a valid subject, chapter, and topic.');
      return;
    }
    if (!form.prompt.trim()) {
      setFormError('Question text is required.');
      return;
    }
    if (form.options.some((opt) => !opt.trim())) {
      setFormError('All four answer options (A, B, C, D) must be filled in.');
      return;
    }
    const normalizedOpts = form.options.map((o) => o.trim().toLowerCase());
    if (new Set(normalizedOpts).size !== 4) {
      setFormError('All four answer options must be distinct.');
      return;
    }
    if (!form.explanation.trim()) {
      setFormError('Please provide an explanation for the correct answer.');
      return;
    }

    if (form.id) {
      updateQuestion(form.id, {
        subjectId: form.subjectId,
        chapterId: form.chapterId,
        topicId: form.topicId,
        prompt: form.prompt.trim(),
        options: form.options.map((o) => o.trim()) as [string, string, string, string],
        correctIndex: form.correctIndex,
        explanation: form.explanation.trim(),
        difficulty: form.difficulty,
        imageUrl: form.imageUrl || undefined,
        isActive: form.isActive,
      });
    } else {
      addQuestion({
        subjectId: form.subjectId,
        chapterId: form.chapterId,
        topicId: form.topicId,
        prompt: form.prompt.trim(),
        options: form.options.map((o) => o.trim()) as [string, string, string, string],
        correctIndex: form.correctIndex,
        explanation: form.explanation.trim(),
        difficulty: form.difficulty,
        imageUrl: form.imageUrl || undefined,
        isActive: form.isActive,
      });
    }
    setEditorOpen(false);
  };

  const runCsvValidation = (rawText: string, fileName: string) => {
    setImportFeedback('');
    setCsvFileName(fileName);
    const validated = validateCsvImport({
      rawCsv: rawText,
      subjects,
      chapters,
      topics,
      existingQuestions: questions,
      allowedSubjectIds: Array.from(assignedIds),
    });
    setCsvRows(validated);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setImportFeedback('Invalid file type. Please upload a .csv file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      runCsvValidation(String(reader.result ?? ''), file.name);
    };
    reader.readAsText(file);
  };

  const validCsvCount = csvRows.filter((r) => r.isValid).length;
  const failedCsvCount = csvRows.filter((r) => !r.isValid).length;

  const handleCommitCsv = () => {
    const importedCount = importValidQuestions(csvRows);
    if (importedCount > 0) {
      setImportFeedback(
        `Successfully imported ${importedCount} validated ${
          importedCount === 1 ? 'question' : 'questions'
        } into the Question Bank.`
      );
      setCsvRows([]);
      setCsvFileName('');
    }
  };

  const formChapters = chapters.filter((c) => c.subjectId === form.subjectId);
  const formTopics = topics.filter((t) => t.chapterId === form.chapterId);

  return (
    <WorkspaceLayout
      title="Question Bank & CSV Import"
      subtitle="Create, edit, deactivate, or bulk-import multiple-choice questions for your assigned subjects."
      actions={
        activeTab === 'bank' ? (
          <button
            type="button"
            disabled={assignedSubjects.length === 0}
            onClick={openNewQuestionModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-slate-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Question
          </button>
        ) : undefined
      }
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'bank', label: 'Question Bank', count: scopedQuestions.length },
            { id: 'csv', label: 'CSV Question Import' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'bank' | 'csv')}
        />

        {activeTab === 'bank' ? (
          <div className="space-y-5">
            {/* Filters */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative lg:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search question prompt..."
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] pl-9 pr-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={subjectFilter}
                onChange={(e) => {
                  setSubjectFilter(e.target.value);
                  setChapterFilter('all');
                  setTopicFilter('all');
                }}
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              >
                <option value="all">All Assigned Subjects</option>
                {assignedSubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setTopicFilter('all');
                }}
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              >
                <option value="all">All Chapters</option>
                {filterChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')
                }
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Only</option>
                <option value="inactive">Deactivated</option>
              </select>
            </div>

            {filterTopics.length > 0 && chapterFilter !== 'all' && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Topic:</span>
                <button
                  type="button"
                  onClick={() => setTopicFilter('all')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    topicFilter === 'all'
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-white border border-[#E5E7EB] text-slate-600'
                  }`}
                >
                  All
                </button>
                {filterTopics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTopicFilter(t.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      topicFilter === t.id
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-white border border-[#E5E7EB] text-slate-600'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            )}

            {/* Question List Table */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">Question</th>
                    <th className="px-5 py-3.5">Subject / Chapter</th>
                    <th className="px-5 py-3.5">Difficulty</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {visibleQuestions.map((q) => {
                    const sub = subjects.find((s) => s.id === q.subjectId);
                    const ch = chapters.find((c) => c.id === q.chapterId);
                    return (
                      <tr key={q.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-4 max-w-md">
                          <p className="font-medium text-[#172033] line-clamp-2">
                            {q.prompt}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Answer: {['A', 'B', 'C', 'D'][q.correctIndex]} (
                            {q.options[q.correctIndex]})
                            {q.imageUrl ? ' · Has diagram' : ''}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          <p className="font-medium text-[#172033]">{sub?.name}</p>
                          <p className="text-slate-500">{ch?.name}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          {q.difficulty}
                        </td>
                        <td className="px-5 py-4 text-xs font-semibold">
                          <span
                            className={
                              q.isActive ? 'text-[#16A34A]' : 'text-slate-400'
                            }
                          >
                            {q.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openEditQuestionModal(q)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleQuestionActive(q.id)}
                              className="text-xs font-medium text-slate-600 hover:text-[#172033] cursor-pointer"
                            >
                              {q.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {visibleQuestions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                        No questions found matching your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* CSV Import Workspace */
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#172033]">
                    Bulk CSV Question Import
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Validate question text, four non-empty options, answer key (A–D), curriculum mapping, and duplicates before importing.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadCsvFile('mocktest-pro-template.csv', SAMPLE_CSV_TEMPLATE)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-medium text-[#172033] hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download CSV Template
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      runCsvValidation(
                        SAMPLE_CSV_VALIDATION_DEMO,
                        'sample-mixed-validation.csv'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-medium text-[#4F46E5] hover:bg-indigo-100 cursor-pointer"
                  >
                    Load Sample CSV (With Errors)
                  </button>
                </div>
              </div>

              <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-8 text-center hover:border-[#4F46E5] transition-colors cursor-pointer">
                <Upload className="h-6 w-6 text-[#4F46E5]" />
                <span className="mt-2 text-sm font-medium text-[#172033]">
                  {csvFileName ? `Selected: ${csvFileName}` : 'Choose a .csv file to validate'}
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  Required columns: subject, chapter, topic, question, option_a, option_b, option_c, option_d, correct_option, explanation
                </span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>

              {importFeedback && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-[#16A34A] font-medium">
                  {importFeedback}
                </div>
              )}
            </div>

            {csvRows.length > 0 && (
              <div className="space-y-4">
                {/* Import Summary Bar */}
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-6">
                    <div>
                      <p className="text-xs text-slate-500">Total Rows</p>
                      <p className="font-mono text-lg font-bold text-[#172033] tabular-nums">
                        {csvRows.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Valid Rows</p>
                      <p className="font-mono text-lg font-bold text-[#16A34A] tabular-nums">
                        {validCsvCount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Failed Validation</p>
                      <p className="font-mono text-lg font-bold text-red-600 tabular-nums">
                        {failedCsvCount}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {failedCsvCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          downloadCsvFile(
                            'mocktest-pro-import-errors.csv',
                            generateErrorReportCsv(csvRows)
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Error Report
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={validCsvCount === 0}
                      onClick={handleCommitCsv}
                      className="rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300 cursor-pointer"
                    >
                      Import {validCsvCount} Valid {validCsvCount === 1 ? 'Question' : 'Questions'}
                    </button>
                  </div>
                </div>

                {/* Row-by-Row Validation Table */}
                <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                        <th className="px-4 py-3">Row</th>
                        <th className="px-4 py-3">Curriculum Path</th>
                        <th className="px-4 py-3">Question Preview</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Validation Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] text-xs">
                      {csvRows.map((row) => (
                        <tr key={row.rowNumber}>
                          <td className="px-4 py-3 font-mono text-slate-500 tabular-nums">
                            #{row.rowNumber}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.subjectName || '—'} / {row.chapterName || '—'} /{' '}
                            {row.topicName || '—'}
                          </td>
                          <td className="px-4 py-3 max-w-xs text-[#172033] font-medium truncate">
                            {row.prompt || '(Missing question text)'}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap font-semibold">
                            {row.isValid ? (
                              <span className="inline-flex items-center gap-1 text-[#16A34A]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Valid
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-red-600">
                                <AlertCircle className="h-3.5 w-3.5" />
                                Failed
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.isValid ? (
                              <span className="text-slate-500">
                                Ready (Answer: {row.correctOptionLetter})
                              </span>
                            ) : (
                              <span className="text-red-700">{row.errors.join(' · ')}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Question Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-lg my-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
              <h2 className="font-display text-lg font-semibold text-[#172033]">
                {form.id ? 'Edit Question' : 'Add New Question'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close question editor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} className="mt-5 space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Subject
                  </label>
                  <select
                    value={form.subjectId}
                    onChange={(e) => {
                      const nextSub = e.target.value;
                      const nextCh =
                        chapters.find((c) => c.subjectId === nextSub)?.id ?? '';
                      const nextTop =
                        topics.find((t) => t.chapterId === nextCh)?.id ?? '';
                      setForm((prev) => ({
                        ...prev,
                        subjectId: nextSub,
                        chapterId: nextCh,
                        topicId: nextTop,
                      }));
                    }}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033]"
                  >
                    {assignedSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Chapter
                  </label>
                  <select
                    value={form.chapterId}
                    onChange={(e) => {
                      const nextCh = e.target.value;
                      const nextTop =
                        topics.find((t) => t.chapterId === nextCh)?.id ?? '';
                      setForm((prev) => ({
                        ...prev,
                        chapterId: nextCh,
                        topicId: nextTop,
                      }));
                    }}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033]"
                  >
                    {formChapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Topic
                  </label>
                  <select
                    value={form.topicId}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, topicId: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033]"
                  >
                    {formTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Question Prompt
                </label>
                <textarea
                  rows={3}
                  value={form.prompt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, prompt: e.target.value }))
                  }
                  placeholder="Enter clear multiple-choice question text..."
                  className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-slate-600">
                  Four Answer Options (select the single correct answer)
                </label>
                {([0, 1, 2, 3] as const).map((idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="correctOption"
                      checked={form.correctIndex === idx}
                      onChange={() =>
                        setForm((prev) => ({ ...prev, correctIndex: idx }))
                      }
                      className="h-4 w-4 accent-[#16A34A]"
                      aria-label={`Mark option ${['A', 'B', 'C', 'D'][idx]} as correct`}
                    />
                    <span className="w-6 font-mono text-xs font-semibold text-slate-500">
                      {['A', 'B', 'C', 'D'][idx]}
                    </span>
                    <input
                      type="text"
                      value={form.options[idx]}
                      onChange={(e) => {
                        const nextOpts = [...form.options] as [
                          string,
                          string,
                          string,
                          string
                        ];
                        nextOpts[idx] = e.target.value;
                        setForm((prev) => ({ ...prev, options: nextOpts }));
                      }}
                      placeholder={`Option ${['A', 'B', 'C', 'D'][idx]}`}
                      className="flex-1 rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Answer Explanation
                </label>
                <textarea
                  rows={2}
                  value={form.explanation}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, explanation: e.target.value }))
                  }
                  placeholder="Explain why the selected option is correct..."
                  className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Difficulty
                  </label>
                  <select
                    value={form.difficulty}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        difficulty: e.target.value as DifficultyLevel,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033]"
                  >
                    <option value="Foundation">Foundation</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Exam-Ready">Exam-Ready</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Optional Question Diagram
                  </label>
                  <select
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#172033]"
                  >
                    {APP_CONFIG.availableQuestionImages.map((img) => (
                      <option key={img.label} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#4F46E5] px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  {form.id ? 'Save Changes' : 'Create Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
};
