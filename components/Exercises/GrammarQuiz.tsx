
import React, { useState } from 'react';
import { Question } from '../../types';
import { SAMPLE_PLACEMENT_QUESTIONS } from '../../constants';
import Button from '../Common/Button';
import { analyzeError } from '../../services/geminiService';

interface GrammarQuizProps {
  onComplete: (score: number) => void;
}

const GrammarQuiz: React.FC<GrammarQuizProps> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const question = SAMPLE_PLACEMENT_QUESTIONS[currentIdx];

  const handleCheck = async () => {
    if (selected === null) return;
    
    const isCorrect = selected === question.correctAnswer;
    if (isCorrect) {
      setScore(s => s + 1);
      setExplanation("<div class=\"section-rule\"><h3>✅ Xuất sắc!</h3>Bạn đã vận dụng đúng quy tắc ngữ pháp. <strong>" + question.options[selected] + "</strong> là lựa chọn hoàn hảo trong ngữ cảnh này.</div>");
    } else {
      setIsAnalyzing(true);
      const aiExplanation = await analyzeError(
        question.text, 
        question.options[selected], 
        question.options[question.correctAnswer]
      );
      setExplanation(aiExplanation || null);
      setIsAnalyzing(false);
    }
    setIsAnswered(true);
  };

  const nextQuestion = () => {
    if (currentIdx < SAMPLE_PLACEMENT_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      setIsAnswered(false);
      setExplanation(null);
    } else {
      onComplete(score + (selected === question.correctAnswer ? 1 : 0));
    }
  };

  const renderMarkdown = (text: string) => {
    if (typeof (window as any).marked === 'undefined') {
      return { __html: text };
    }
    // Cấu hình marked để cho phép HTML tags trong nội dung AI
    (window as any).marked.setOptions({
      headerIds: false,
      mangle: false,
      sanitize: false
    });
    return { __html: (window as any).marked.parse(text) };
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-100 overflow-hidden relative">
      {/* Progress Bar tinh tế */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-orange-400 transition-all duration-1000 ease-out" 
          style={{ width: `${((currentIdx + 1) / SAMPLE_PLACEMENT_QUESTIONS.length) * 100}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg shadow-lg">
            {currentIdx + 1}
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Thử thách hiện tại</span>
            <span className="text-sm font-bold text-slate-900">Level: Intermediate</span>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-xl border border-blue-100">
          <i className="fas fa-bullseye text-blue-500"></i>
          <span className="text-sm font-bold text-blue-700">Câu {currentIdx + 1}/{SAMPLE_PLACEMENT_QUESTIONS.length}</span>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
          {question.text.includes('___') ? (
            <>
              Điền từ chính xác nhất vào chỗ trống:
              <div className="mt-6 p-8 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-2xl md:text-3xl text-slate-700 font-medium italic tracking-wide">
                  "{question.text.split('___')[0]} <span className="text-blue-600 font-bold border-b-4 border-blue-200 px-4">?</span> {question.text.split('___')[1]}"
                </p>
              </div>
            </>
          ) : question.text}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-12">
        {question.options.map((opt, i) => (
          <button
            key={i}
            disabled={isAnswered}
            onClick={() => setSelected(i)}
            className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex items-center gap-6 group ${
              selected === i 
                ? isAnswered 
                  ? (i === question.correctAnswer ? 'border-green-500 bg-green-50 shadow-md' : 'border-red-500 bg-red-50 shadow-md')
                  : 'border-blue-500 bg-blue-50 shadow-xl shadow-blue-50 -translate-y-1'
                : isAnswered && i === question.correctAnswer
                  ? 'border-green-500 bg-green-50 ring-2 ring-green-100'
                  : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50 text-slate-600'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-colors ${
              selected === i ? 'bg-blue-600 text-white shadow-inner' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
            }`}>
              {String.fromCharCode(65 + i)}
            </div>
            <span className="text-xl font-bold">{opt}</span>
            <div className="ml-auto">
              {isAnswered && i === question.correctAnswer && <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center animate-bounce shadow-lg"><i className="fas fa-check"></i></div>}
              {isAnswered && selected === i && i !== question.correctAnswer && <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg"><i className="fas fa-times"></i></div>}
            </div>
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
            
            <div className="flex items-center gap-3 mb-6 relative">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white shadow-md">
                <i className="fas fa-award"></i>
              </div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">PHÂN TÍCH TỪ CHUYÊN GIA</h3>
            </div>
            
            <div className="prose-edu">
              {isAnalyzing ? (
                <div className="py-12 flex flex-col items-center justify-center gap-6">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <i className="fas fa-brain absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600"></i>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-slate-800 text-lg">Đang tổng hợp kiến thức...</p>
                    <p className="text-slate-400 text-sm">Gemini AI đang xây dựng bài giảng cá nhân hóa cho bạn</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4" dangerouslySetInnerHTML={renderMarkdown(explanation || question.explanation)} />
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-8 border-t border-slate-100">
        <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm font-medium">
          <i className="fas fa-info-circle"></i>
          <span>Gợi ý: Đọc kỹ phần giải thích để nhớ lâu hơn.</span>
        </div>
        
        {!isAnswered ? (
          <Button onClick={handleCheck} disabled={selected === null} className="w-full md:w-auto px-12 py-5 text-xl font-bold shadow-blue-200">
            XÁC NHẬN ĐÁP ÁN
          </Button>
        ) : (
          <Button onClick={nextQuestion} variant="secondary" className="w-full md:w-auto px-12 py-5 text-xl font-bold group">
            {currentIdx === SAMPLE_PLACEMENT_QUESTIONS.length - 1 ? 'XEM TỔNG KẾT' : 'CÂU TIẾP THEO'}
            <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
          </Button>
        )}
      </div>
    </div>
  );
};

export default GrammarQuiz;
