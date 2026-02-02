
import React, { useState, useEffect } from 'react';
import { generateLessonContent } from '../../services/geminiService';
import { exportToDocx, exportToPptx } from '../../services/exportService';
import Button from '../Common/Button';
import { UserLevel } from '../../types';

interface LessonPresenterProps {
    topic: string;
    grade: number;
    level: UserLevel;
    onBack: () => void;
}

const LessonPresenter: React.FC<LessonPresenterProps> = ({ topic, grade, level, onBack }) => {
    const [content, setContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            setIsLoading(true);
            const res = await generateLessonContent(topic, grade, level);
            setContent(res);
            setIsLoading(false);
        };
        fetchContent();
    }, [topic, grade, level]);

    const handleExportWord = () => {
        exportToDocx(topic, content);
    };

    const handleExportPPT = () => {
        exportToPptx(topic, content);
    };

    return (
        <div className="max-w-4xl mx-auto py-8 space-y-6">
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold transition-colors"
                >
                    <i className="fas fa-arrow-left"></i> Quay lại
                </button>
                <div className="flex gap-3">
                    <Button variant="outline" onClick={handleExportWord} disabled={isLoading}>
                        <i className="fas fa-file-word text-blue-600"></i> Xuất Word
                    </Button>
                    <Button variant="outline" onClick={handleExportPPT} disabled={isLoading}>
                        <i className="fas fa-file-powerpoint text-orange-600"></i> Xuất PPT
                    </Button>
                </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 min-h-[60vh] relative overflow-hidden">
                {isLoading ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-10 text-center p-6">
                        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                        <h3 className="text-xl font-bold text-slate-800">AI đang soạn bài giảng trình độ {level}...</h3>
                        <p className="text-slate-500 mt-2">Nội dung đang được cá nhân hóa cho học sinh lớp {grade}</p>
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 border-b pb-6">{topic}</h1>
                        <div
                            className="prose-edu custom-scrollbar overflow-y-auto max-h-[70vh] pr-4"
                            dangerouslySetInnerHTML={{ __html: (window as any).marked?.parse(content) || content }}
                        />
                    </div>
                )}
            </div>

            {!isLoading && (
                <div className="bg-blue-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                    <div className="flex gap-4 items-center">
                        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
                            <i className="fas fa-brain"></i>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl">Đã sẵn sàng luyện tập?</h4>
                            <p className="opacity-80">Làm các bài tập thực hành ngay để ghi nhớ kiến thức vừa học.</p>
                        </div>
                    </div>
                    <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">
                        Luyện tập ngay <i className="fas fa-arrow-right"></i>
                    </Button>
                </div>
            )}
        </div>
    );
};

export default LessonPresenter;
