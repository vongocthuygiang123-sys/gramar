
import React from 'react';
import { Question, UserLevel } from './types';

export const SAMPLE_PLACEMENT_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: "She ___ to school every day.",
    options: ["go", "goes", "going", "gone"],
    correctAnswer: 1,
    explanation: "Đây là thì Hiện tại đơn với chủ ngữ 'She' số ít, động từ cần thêm 'es'.",
    category: "Tenses"
  },
  {
    id: 'q2',
    text: "The book is ___ the table.",
    options: ["on", "at", "in", "with"],
    correctAnswer: 0,
    explanation: "Dùng giới từ 'on' để chỉ vị trí trên bề mặt của một vật.",
    category: "Prepositions"
  },
  {
    id: 'q3',
    text: "If I ___ you, I would study harder.",
    options: ["am", "was", "were", "been"],
    correctAnswer: 2,
    explanation: "Câu điều kiện loại 2, mệnh đề If dùng 'were' cho tất cả các ngôi.",
    category: "Conditionals"
  }
];

export const GRADE_LEVELS = Array.from({ length: 12 }, (_, i) => i + 1);

export const GRAMMAR_CATEGORIES = [
  { id: 'tenses', name: 'Các thì cơ bản', icon: 'fa-clock' },
  { id: 'parts-of-speech', name: 'Từ loại', icon: 'fa-font' },
  { id: 'passive-voice', name: 'Câu bị động', icon: 'fa-exchange-alt' },
  { id: 'relative-clauses', name: 'Mệnh đề quan hệ', icon: 'fa-link' },
  { id: 'conditionals', name: 'Câu điều kiện', icon: 'fa-question-circle' },
  { id: 'reported-speech', name: 'Câu gián tiếp', icon: 'fa-comment-dots' }
];
