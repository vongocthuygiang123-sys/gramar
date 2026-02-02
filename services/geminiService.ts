
import { GoogleGenAI, Type } from "@google/genai";
import { UserLevel, RoadmapItem } from "../types";

// Fallback models in order of preference (default: gemini-3-pro-preview)
const FALLBACK_MODELS = [
  "gemini-3-flash-preview",
  "gemini-3-pro-preview",
  "gemini-2.5-flash"
];

const DEFAULT_MODEL = "gemini-3-pro-preview";

// Get API key from localStorage
const getApiKey = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('gemini_api_key');
  }
  return null;
};

// Set API key to localStorage
export const setApiKey = (key: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('gemini_api_key', key);
  }
};

// Check if API key exists
export const hasApiKey = (): boolean => {
  return !!getApiKey();
};

// Get selected model from localStorage or default
export const getSelectedModel = (): string => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('gemini_model') || DEFAULT_MODEL;
  }
  return DEFAULT_MODEL;
};

// Set selected model
export const setSelectedModel = (model: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('gemini_model', model);
  }
};

// Get available models
export const getAvailableModels = (): string[] => FALLBACK_MODELS;

// Create AI instance with user's API key
const getAI = () => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API_KEY_MISSING");
  }
  return new GoogleGenAI({ apiKey });
};

// Generic function to call AI with fallback mechanism
const callWithFallback = async <T>(
  operation: (ai: GoogleGenAI, model: string) => Promise<T>,
  startModel?: string
): Promise<T> => {
  const ai = getAI();
  const startIndex = startModel ? FALLBACK_MODELS.indexOf(startModel) : 0;
  const modelsToTry = FALLBACK_MODELS.slice(startIndex >= 0 ? startIndex : 0);

  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      return await operation(ai, model);
    } catch (error: any) {
      console.warn(`Model ${model} failed:`, error?.message || error);
      lastError = error;
      // Continue to next model
    }
  }

  // All models failed
  throw new Error(`ALL_MODELS_FAILED: ${lastError?.message || 'Unknown error'}`);
};

export const generatePersonalizedRoadmap = async (grade: number, level: UserLevel): Promise<RoadmapItem[]> => {
  const prompt = `Xây dựng lộ trình học ngữ pháp tiếng Anh 4 tuần cho học sinh lớp ${grade} thuộc cấp ${level}. 
  Trả về dữ liệu dưới dạng JSON mảng các đối tượng có cấu trúc: 
  { week: number, topic: string, description: string, status: 'locked' }. 
  Chỉ trả về JSON.`;

  return callWithFallback(async (ai, model) => {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              week: { type: Type.NUMBER },
              topic: { type: Type.STRING },
              description: { type: Type.STRING },
              status: { type: Type.STRING }
            },
            required: ["week", "topic", "description", "status"]
          }
        }
      }
    });

    const roadmap = JSON.parse(response.text || "[]");
    if (roadmap.length > 0) roadmap[0].status = 'current';
    return roadmap;
  }, getSelectedModel());
};

export const chatWithAITutor = async (message: string, context: string) => {
  const systemInstruction = `Bạn là một chuyên gia giáo dục tiếng Anh hàng đầu. 
  Hãy giải thích các quy tắc ngữ pháp bằng Markdown. 
  Sử dụng cấu trúc trình bày chuyên nghiệp:
  - Sử dụng <div class="section-rule"> cho kiến thức chuẩn.
  - Sử dụng <div class="section-tip"> cho mẹo ghi nhớ.
  - Bôi đậm các từ khóa quan trọng.
  Ngôn ngữ phù hợp với trình độ: ${context}. Trình bày cực kỳ rõ ràng, sư phạm.`;

  return callWithFallback(async (ai, model) => {
    const response = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction: systemInstruction
      }
    });
    return response.text || "Xin lỗi, mình gặp chút trục trặc khi suy nghĩ. Thử lại sau nhé!";
  }, getSelectedModel());
};

export const analyzeError = async (question: string, userAnswer: string, correctAnswer: string) => {
  const prompt = `Bạn là chuyên gia giáo dục English Top-tier. Hãy phân tích lỗi sai cực kỳ chuyên sâu.
  Câu hỏi: "${question}". Học sinh chọn: "${userAnswer}". Đáp án đúng: "${correctAnswer}".
  
  YÊU CẦU TRÌNH BÀY (BẮT BUỘC):
  1. Sử dụng <div class="section-error"> để giải thích vì sao chọn "${userAnswer}" là sai (về mặt tư duy hoặc thói quen).
  2. Sử dụng <div class="section-rule"> để trình bày quy tắc ngữ pháp chuẩn (Công thức, cách dùng).
  3. Sử dụng <div class="section-tip"> để đưa ra "Mẹo chuyên gia" giúp học sinh không bao giờ sai lại lỗi này.
  
  Hãy sử dụng Markdown bên trong các thẻ div này để định dạng text (bold, list, code). Trình bày bằng tiếng Việt, giọng văn khích lệ nhưng chuyên nghiệp.`;

  return callWithFallback(async (ai, model) => {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text || "Không thể phân tích lỗi sai lúc này.";
  }, getSelectedModel());
};

export const generateLessonContent = async (topic: string, grade: number, level: UserLevel) => {
  const prompt = `Bạn là một chuyên gia giáo dục tiếng Anh. Hãy soạn một bài giảng chi tiết về chủ đề "${topic}" cho học sinh lớp ${grade} (${level}).
  
  Yêu cầu nội dung (BẮT BUỘC):
  1. Giới thiệu tổng quan.
  2. Cấu trúc ngữ pháp (dùng các ví dụ thực tế).
  3. Mẹo ghi nhớ độc đáo.
  4. 3 câu hỏi luyện tập nhanh.
  
  Định dạng bài viết bằng Markdown chuyên nghiệp. Sử dụng các thẻ:
  - <div class="section-rule"> cho phần kiến thức.
  - <div class="section-tip"> cho phần mẹo.
  - Bôi đậm các từ khóa quan trọng.`;

  return callWithFallback(async (ai, model) => {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text || "Không thể tải nội dung bài học.";
  }, getSelectedModel());
};
