import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Lock,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ANSWERS, QUESTION_SHEETS, QuestionSheet, TOTAL_QUESTIONS } from '../data/questions';

interface AnswersViewProps {
  onBackToQuestions: () => void;
  onRelockAnswers: () => void;
}

type ViewTab = 'by-sheet' | 'full-key';

export function AnswersView({ onBackToQuestions, onRelockAnswers }: AnswersViewProps) {
  const [zoomPercent, setZoomPercent] = useState(110);
  const [activeTab, setActiveTab] = useState<ViewTab>('by-sheet');
  const [previewSheet, setPreviewSheet] = useState<QuestionSheet | null>(null);
  const [previewZoom, setPreviewZoom] = useState(125);

  const adjustZoom = (delta: number) => {
    setZoomPercent((z) => Math.min(240, Math.max(80, z + delta)));
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
      {/* Zoom & View Toolbar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToQuestions}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Questions</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-emerald-700 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Answer Key Unlocked</span>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('by-sheet')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition whitespace-nowrap ${
              activeTab === 'by-sheet'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            By Sheet (50)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('full-key')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition whitespace-nowrap ${
              activeTab === 'full-key'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            answers.txt (1–132)
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 gap-1">
            <button
              type="button"
              onClick={() => adjustZoom(-20)}
              disabled={zoomPercent <= 80}
              className="p-2 rounded-lg text-slate-700 hover:bg-white disabled:opacity-40 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Zoom out answers"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="font-mono-tabular text-xs font-semibold text-slate-800 px-2 min-w-[52px] text-center">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => adjustZoom(20)}
              disabled={zoomPercent >= 240}
              className="p-2 rounded-lg text-slate-700 hover:bg-white disabled:opacity-40 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Zoom in answers"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomPercent(100)}
              className="p-2 rounded-lg text-slate-600 hover:bg-white min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Reset zoom"
              title="Reset zoom to 100%"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRelockAnswers}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[44px]"
          >
            <Lock className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Lock Answers</span>
          </button>
        </div>
      </div>

      {/* Scrollable Zoomable Answer Canvas */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div
          className="origin-top-left transition-transform duration-150"
          style={{
            transform: `scale(${zoomPercent / 100})`,
            width: `${100 / (zoomPercent / 100)}%`,
          }}
        >
          {activeTab === 'by-sheet' ? (
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {QUESTION_SHEETS.map((sheet) => (
                <div
                  key={sheet.sheetNumber}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        Sheet {String(sheet.sheetNumber).padStart(2, '0')} · {sheet.part} ·{' '}
                        {sheet.ref}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewSheet(sheet);
                          setPreviewZoom(120);
                        }}
                        className="inline-flex items-center gap-1 text-sky-700 font-medium hover:underline shrink-0"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Sheet
                      </button>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 mt-1">
                      {sheet.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    {sheet.questionNumbers.map((qNum) => (
                      <div
                        key={qNum}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 font-mono-tabular text-xs font-semibold text-slate-900"
                      >
                        <span className="text-slate-500 mr-1">Q{qNum}:</span>
                        <span className="text-sky-700">{ANSWERS[qNum]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-6xl mx-auto bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Official Answer Key (answers.txt)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Questions 1 through 132 · Tap any question to view its sheet image
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11 gap-2">
                {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => i + 1).map((qNum) => {
                  const targetSheet = QUESTION_SHEETS.find((s) =>
                    s.questionNumbers.includes(qNum)
                  );
                  return (
                    <button
                      key={qNum}
                      type="button"
                      onClick={() => {
                        if (targetSheet) {
                          setPreviewSheet(targetSheet);
                          setPreviewZoom(120);
                        }
                      }}
                      className="px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:border-sky-400 hover:bg-sky-50/60 font-mono-tabular text-xs flex items-center justify-between transition cursor-pointer"
                    >
                      <span className="text-slate-500">{qNum}</span>
                      <span className="font-semibold text-sky-700">{ANSWERS[qNum]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Zoomable Question + Answers Modal Preview */}
      {previewSheet && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewSheet(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500">
                  Sheet {previewSheet.sheetNumber} · {previewSheet.part} · {previewSheet.ref}
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {previewSheet.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.max(75, z - 25))}
                    className="p-2 rounded-lg text-slate-700 hover:bg-white"
                    aria-label="Zoom out question"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="font-mono-tabular text-xs font-semibold px-2 min-w-[48px] text-center">
                    {previewZoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.min(250, z + 25))}
                    className="p-2 rounded-lg text-slate-700 hover:bg-white"
                    aria-label="Zoom in question"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewSheet(null)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 bg-slate-50">
              <img
                src={previewSheet.imageUrl}
                alt={`Sheet ${previewSheet.sheetNumber}: ${previewSheet.title}`}
                style={{ width: `${previewZoom}%`, maxWidth: 'none' }}
                className="mx-auto rounded-lg border border-slate-200 bg-white block"
              />
            </div>

            <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center gap-2.5 rounded-b-2xl">
              <span className="text-xs font-semibold text-slate-600 mr-1">Answers:</span>
              {previewSheet.questionNumbers.map((qNum) => (
                <span
                  key={qNum}
                  className="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 font-mono-tabular text-sm font-semibold text-sky-900"
                >
                  Q{qNum} → {ANSWERS[qNum]}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
