
import React, { useState } from 'react';
import Button from '../Common/Button';

interface GrammarPlaygroundProps {
    onBack: () => void;
}

const GrammarPlayground: React.FC<GrammarPlaygroundProps> = ({ onBack }) => {
    const [gameMode, setGameMode] = useState<'scramble' | 'blitz' | 'selection'>('selection');

    return (
        <div className="max-w-4xl mx-auto py-8 space-y-8">
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold transition-colors"
                >
                    <i className="fas fa-arrow-left"></i> Quay lại
                </button>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">GRAMMAR <span className="text-blue-600">PLAYGROUND</span></h2>
            </div>

            {gameMode === 'selection' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <button
                        onClick={() => setGameMode('scramble')}
                        className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all group text-left"
                    >
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                            <i className="fas fa-random"></i>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Sentence Scramble</h3>
                        <p className="text-slate-500">Sắp xếp các từ bị xáo trộn để tạo thành câu hoàn chỉnh theo đúng ngữ pháp.</p>
                    </button>

                    <button
                        onClick={() => setGameMode('blitz')}
                        className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all group text-left"
                    >
                        <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                            <i className="fas fa-bolt"></i>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Grammar Blitz</h3>
                        <p className="text-slate-500">Thử thách phản xạ nhanh! Chọn đáp án đúng trong 5 giây cho mỗi câu hỏi.</p>
                    </button>
                </div>
            )}

            {gameMode !== 'selection' && (
                <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl text-center flex flex-col items-center justify-center min-h-[50vh]">
                    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-4xl text-slate-300 mb-6">
                        <i className="fas fa-hammer"></i>
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 mb-4">Under Construction</h3>
                    <p className="text-slate-500 max-w-sm mb-10 text-lg">Hệ thống đang được AI nâng cấp để tạo các thử thách {gameMode === 'scramble' ? 'Sắp xếp câu' : 'Blitz'} cá nhân hóa cho bạn.</p>
                    <Button variant="outline" onClick={() => setGameMode('selection')}>
                        Chọn trò chơi khác
                    </Button>
                </div>
            )}

            <div className="bg-gradient-primary rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 max-w-md">
                    <h4 className="text-3xl font-black mb-4">Xếp hạng cao?</h4>
                    <p className="opacity-90 mb-8 text-lg leading-relaxed">Luyện tập thường xuyên để leo bảng xếp hạng và nhận huy hiệu độc quyền!</p>
                    <div className="flex -space-x-3 mb-8">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-white/20 flex items-center justify-center">
                                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                            </div>
                        ))}
                        <div className="w-12 h-12 rounded-full border-4 border-white bg-white/20 backdrop-blur flex items-center justify-center text-xs font-bold">
                            +120
                        </div>
                    </div>
                </div>
                <i className="fas fa-trophy absolute -bottom-10 -right-10 text-[15rem] opacity-10 transform -rotate-12"></i>
            </div>
        </div>
    );
};

export default GrammarPlayground;
