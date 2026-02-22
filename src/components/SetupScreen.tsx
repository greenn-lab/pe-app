import { useState } from 'react';
import type { ExamType, AppState } from '../types';

interface Props {
  onStart: (state: AppState) => void;
}

export function SetupScreen({ onStart }: Props) {
  const [examType, setExamType] = useState<ExamType>('exam1');
  const [question, setQuestion] = useState('');

  const handleStart = () => {
    if (!question.trim()) return;
    onStart({ examType, question: question.trim(), blocks: [] });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-lg flex flex-col gap-8">
        <h1 className="text-2xl font-bold text-center text-gray-800">기술사 답안 작성 도구</h1>

        {/* 교시 선택 */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-gray-600">교시 선택</p>
          <div className="flex gap-4">
            {(['exam1', 'exam2'] as ExamType[]).map((type) => (
              <button
                key={type}
                onClick={() => setExamType(type)}
                className={`flex-1 py-4 rounded-xl border-2 text-base font-semibold transition-colors cursor-pointer ${
                  examType === type
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
                }`}
              >
                {type === 'exam1' ? '1교시' : '2교시'}
              </button>
            ))}
          </div>
        </div>

        {/* 문제 입력 */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-600" htmlFor="question">
            문제 텍스트
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="문제를 입력하세요..."
            rows={5}
            className="w-full border-2 border-gray-200 rounded-xl p-3 text-sm text-gray-800 resize-none focus:outline-none focus:border-blue-400 transition-colors"
          />
        </div>

        {/* 시작 버튼 */}
        <button
          onClick={handleStart}
          disabled={!question.trim()}
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          작성 시작
        </button>
      </div>
    </div>
  );
}
