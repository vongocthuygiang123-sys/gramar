import React, { useState, useEffect } from 'react';
import { UserLevel, UserProgress, RoadmapItem } from './types';
import { GRADE_LEVELS, GRAMMAR_CATEGORIES } from './constants';
import Navbar from './components/Layout/Navbar';
import AITutor from './components/AI/AITutor';
import Button from './components/Common/Button';
import GrammarQuiz from './components/Exercises/GrammarQuiz';
import LessonPresenter from './components/Learning/LessonPresenter';
import GrammarPlayground from './components/Exercises/GrammarPlayground';
import ProgressStats from './components/Dashboard/ProgressStats';
import ApiKeyModal from './components/Settings/ApiKeyModal';
import { generatePersonalizedRoadmap, hasApiKey } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<'onboarding' | 'placement' | 'dashboard' | 'learning' | 'playground'>('onboarding');
  const [currentTopic, setCurrentTopic] = useState<string>('Thì Hiện tại đơn');
  const [progress, setProgress] = useState<UserProgress>({
    level: UserLevel.UNKNOWN,
    grade: 6,
    completedLessons: [],
    testScores: [],
    currentRoadmap: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Show API Key modal on first load if no key exists
  useEffect(() => {
    if (!hasApiKey()) {
      setIsSettingsOpen(true);
    }
  }, []);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('user_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress(parsed);
        if (parsed.level !== UserLevel.UNKNOWN) {
          setStep('dashboard');
        }
      } catch (e) {
        console.error("Failed to parse progress");
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('user_progress', JSON.stringify(progress));
  }, [progress]);

  const handleStartPlacement = (grade: number) => {
    let level = UserLevel.PRIMARY;
    if (grade > 5 && grade <= 9) level = UserLevel.SECONDARY;
    else if (grade > 9) level = UserLevel.HIGH_SCHOOL;

    setProgress(prev => ({ ...prev, grade, level }));
    setStep('placement');
  };

  const handlePlacementComplete = async (score: number) => {
    setIsLoading(true);
    setStep('dashboard');

    // Generate AI Roadmap based on level and grade
    const roadmap = await generatePersonalizedRoadmap(progress.grade, progress.level);

    setProgress(prev => ({
      ...prev,
      testScores: [...prev.testScores, { date: new Date().toLocaleDateString(), score, total: 3 }],
      currentRoadmap: roadmap
    }));

    setIsLoading(false);

    // Confetti celebration
    // Fix: Cast window to any to access confetti property without TypeScript errors
    if ((window as any).confetti) {
      (window as any).confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {step !== 'onboarding' && step !== 'placement' && (
        <Navbar userLevel={progress.level} grade={progress.grade} onOpenSettings={() => setIsSettingsOpen(true)} />
      )}

      <main className="flex-1 p-6 md:p-8">
        {/* Step 1: Onboarding */}
        {step === 'onboarding' && (
          <div className="max-w-4xl mx-auto py-12 text-center">
            <div className="mb-8 inline-block animate-float">
              <div className="w-24 h-24 bg-gradient-primary rounded-3xl shadow-xl flex items-center justify-center text-white text-5xl">
                <i className="fas fa-rocket"></i>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
              Chinh phục <span className="text-gradient-primary">Ngữ pháp Tiếng Anh</span>
            </h1>
            <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
              Hệ thống học tập cá nhân hóa sử dụng trí tuệ nhân tạo Gemini giúp bạn nắm vững mọi cấu trúc ngữ pháp từ lớp 1 đến lớp 12.
            </p>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-md mx-auto">
              <h3 className="font-bold text-slate-800 mb-4 text-left">Chọn lớp của bạn để bắt đầu:</h3>
              <div className="grid grid-cols-4 gap-3 mb-8">
                {GRADE_LEVELS.map(g => (
                  <button
                    key={g}
                    onClick={() => handleStartPlacement(g)}
                    className="p-3 rounded-xl border-2 border-slate-100 hover:border-blue-400 hover:bg-blue-50 text-slate-600 font-bold transition-all"
                  >
                    {g}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400">Bạn sẽ thực hiện bài kiểm tra trình độ ngắn ngay sau khi chọn.</p>
            </div>
          </div>
        )}

        {/* Step 2: Placement Test */}
        {step === 'placement' && (
          <div className="py-12">
            <div className="max-w-xl mx-auto text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Kiểm tra đầu vào</h2>
              <p className="text-slate-500">Hãy trả lời 3 câu hỏi nhanh để AI xây dựng lộ trình riêng cho bạn.</p>
            </div>
            <GrammarQuiz onComplete={handlePlacementComplete} />
          </div>
        )}

        {/* Step 3: Dashboard */}
        {step === 'dashboard' && (
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <div className="w-20 h-20 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-6"></div>
                <h3 className="text-2xl font-bold text-slate-800">Gemini AI đang làm việc...</h3>
                <p className="text-slate-500 max-w-sm mt-2">Chúng mình đang phân tích trình độ và xây dựng lộ trình học tập tối ưu cho bạn.</p>
              </div>
            ) : (
              <>
                {/* Header Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl">
                      <i className="fas fa-fire"></i>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-medium">Chuỗi học tập</p>
                      <h4 className="text-2xl font-bold text-slate-800">1 Ngày</h4>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-medium">Đã hoàn thành</p>
                      <h4 className="text-2xl font-bold text-slate-800">0 Chủ đề</h4>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-xl">
                      <i className="fas fa-star"></i>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-medium">Điểm trung bình</p>
                      <h4 className="text-2xl font-bold text-slate-800">{progress.testScores[0]?.score || 0}/3</h4>
                    </div>
                  </div>
                </div>

                {/* Progress Stats Section */}
                <ProgressStats progress={progress} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Learning Roadmap */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-slate-800">Lộ trình 4 tuần của bạn</h3>
                      <button className="text-blue-600 text-sm font-bold hover:underline">Xem tất cả</button>
                    </div>

                    <div className="space-y-4">
                      {progress.currentRoadmap.map((item, idx) => (
                        <div key={idx} className={`p-6 rounded-3xl border transition-all ${item.status === 'current'
                          ? 'bg-blue-50 border-blue-200 ring-2 ring-blue-100 shadow-md'
                          : 'bg-white border-slate-100 opacity-70'
                          }`}>
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${item.status === 'current' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'
                              }`}>
                              {item.week}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <h4 className={`text-lg font-bold ${item.status === 'current' ? 'text-blue-900' : 'text-slate-700'}`}>
                                  Tuần {item.week}: {item.topic}
                                </h4>
                                {item.status === 'completed' && (
                                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Xong</span>
                                )}
                              </div>
                              <p className="text-slate-500 mt-1 text-sm">{item.description}</p>
                              {item.status === 'current' && (
                                <Button className="mt-4" onClick={() => {
                                  setCurrentTopic(item.topic);
                                  setStep('learning');
                                }}>
                                  Học ngay <i className="fas fa-play text-xs"></i>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Library & AI Tutor Info */}
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                      <h3 className="text-lg font-bold text-slate-800 mb-4">Kho ngữ pháp</h3>
                      <div className="space-y-2">
                        {GRAMMAR_CATEGORIES.map(cat => (
                          <button key={cat.id} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                            <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-xl flex items-center justify-center group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                              <i className={`fas ${cat.icon}`}></i>
                            </div>
                            <span className="font-medium text-slate-600 group-hover:text-slate-900">{cat.name}</span>
                            <i className="fas fa-chevron-right ml-auto text-slate-300 group-hover:text-blue-400"></i>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-primary p-6 rounded-3xl text-white shadow-lg relative overflow-hidden">
                      <div className="relative z-10">
                        <h4 className="font-bold text-xl mb-2">Gặp khó khăn?</h4>
                        <p className="text-sm opacity-90 mb-4">Hãy hỏi AI Tutor ngay để được giải thích cấu trúc ngữ pháp chi tiết.</p>
                        <div className="flex items-center gap-2 text-sm font-bold bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-lg">
                          <i className="fas fa-bolt text-amber-300"></i> Trả lời tức thì
                        </div>
                        <Button
                          variant="secondary"
                          className="mt-6 bg-white text-blue-600 hover:bg-blue-50 w-full"
                          onClick={() => setStep('playground')}
                        >
                          Vào Playground <i className="fas fa-gamepad ml-2"></i>
                        </Button>
                      </div>
                      <i className="fas fa-robot absolute -bottom-4 -right-4 text-7xl opacity-20 transform rotate-12"></i>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 4: Learning Session */}
        {step === 'learning' && (
          <LessonPresenter
            topic={currentTopic}
            grade={progress.grade}
            level={progress.level}
            onBack={() => setStep('dashboard')}
          />
        )}

        {/* Step 5: Grammar Playground */}
        {step === 'playground' && (
          <GrammarPlayground onBack={() => setStep('dashboard')} />
        )}
      </main>

      <AITutor userLevel={progress.level} />

      <footer className="bg-white border-t border-slate-100 py-6 px-8 text-center text-slate-400 text-sm">
        <p>&copy; 2024 E-Grammar Master Pro. All rights reserved.</p>
        <div className="mt-2 flex justify-center gap-4">
          <a href="#" className="hover:text-blue-500 transition-colors">Điều khoản</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Bảo mật</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Liên hệ</a>
        </div>
      </footer>

      {/* API Key Settings Modal */}
      <ApiKeyModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={() => { }}
      />
    </div>
  );
};

export default App;
