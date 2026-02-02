
import React, { useState, useEffect } from 'react';
import Button from '../Common/Button';
import { setApiKey, hasApiKey, getAvailableModels, getSelectedModel, setSelectedModel } from '../../services/geminiService';

interface ApiKeyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave }) => {
    const [apiKey, setApiKeyLocal] = useState('');
    const [selectedModel, setSelectedModelLocal] = useState(getSelectedModel());
    const [error, setError] = useState('');
    const models = getAvailableModels();

    useEffect(() => {
        if (isOpen) {
            setSelectedModelLocal(getSelectedModel());
        }
    }, [isOpen]);

    const handleSave = () => {
        if (!apiKey.trim() && !hasApiKey()) {
            setError('Vui lòng nhập API Key để sử dụng ứng dụng.');
            return;
        }
        if (apiKey.trim()) {
            setApiKey(apiKey.trim());
        }
        setSelectedModel(selectedModel);
        setError('');
        onSave();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="bg-gradient-primary p-6 text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                            <i className="fas fa-key"></i>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Thiết lập Model & API Key</h2>
                            <p className="text-sm opacity-80">Cấu hình để sử dụng AI Gemini</p>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">
                    {/* Model Selection */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Chọn Model AI</label>
                        <div className="grid grid-cols-1 gap-3">
                            {models.map((model, index) => (
                                <button
                                    key={model}
                                    onClick={() => setSelectedModelLocal(model)}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${selectedModel === model
                                            ? 'border-blue-500 bg-blue-50 shadow-lg'
                                            : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${selectedModel === model ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                                                }`}>
                                                <i className="fas fa-robot"></i>
                                            </div>
                                            <div>
                                                <p className={`font-bold ${selectedModel === model ? 'text-blue-900' : 'text-slate-700'}`}>
                                                    {model}
                                                </p>
                                                {index === 0 && (
                                                    <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">
                                                        Mặc định
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        {selectedModel === model && (
                                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white">
                                                <i className="fas fa-check text-xs"></i>
                                            </div>
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* API Key Input */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                            Nhập API Key <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKeyLocal(e.target.value)}
                                placeholder={hasApiKey() ? '••••••••••••••••' : 'AIza...'}
                                className="w-full p-4 pr-12 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-lg"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                                <i className="fas fa-lock"></i>
                            </div>
                        </div>
                        {error && (
                            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </p>
                        )}
                        <a
                            href="https://aistudio.google.com/apikey"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 text-sm font-medium mt-3 inline-flex items-center gap-1.5 hover:underline"
                        >
                            <i className="fas fa-external-link-alt"></i> Lấy API Key tại Google AI Studio
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                    {hasApiKey() && (
                        <Button variant="ghost" onClick={onClose}>
                            Hủy
                        </Button>
                    )}
                    <Button onClick={handleSave}>
                        <i className="fas fa-save mr-2"></i> Lưu cấu hình
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ApiKeyModal;
