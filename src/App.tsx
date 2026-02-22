/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy, 
  Info,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { questions } from './data/questions';
import { Difficulty, GrammarCategory, Question } from './types';

const DifficultyBadge = ({ difficulty }: { difficulty: Difficulty }) => {
  const colors = {
    [Difficulty.Beginner]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    [Difficulty.Intermediate]: 'bg-amber-100 text-amber-700 border-amber-200',
    [Difficulty.Advanced]: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${colors[difficulty]}`}>
      {difficulty}
    </span>
  );
};

const CategoryBadge = ({ category }: { category: GrammarCategory }) => (
  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
    {category}
  </span>
);

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [history, setHistory] = useState<{ questionId: string; isCorrect: boolean }[]>([]);

  const currentQuestion = questions[currentIndex];

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setHistory(prev => [...prev, { questionId: currentQuestion.id, isCorrect }]);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setHistory([]);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  const encouragementMessage = useMemo(() => {
    const ratio = score / questions.length;
    if (ratio === 1) return "太棒了！你是语法大师！🌟";
    if (ratio >= 0.8) return "非常出色！继续保持！🚀";
    if (ratio >= 0.6) return "做得不错，再接再厉！👍";
    return "加油！多练习一定会进步的！💪";
  }, [score]);

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-amber-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">测试完成!</h2>
          <div className="text-5xl font-black text-blue-600 mb-4">
            {score} <span className="text-2xl text-slate-400 font-normal">/ {questions.length}</span>
          </div>
          <p className="text-slate-600 mb-8 text-lg">{encouragementMessage}</p>
          
          <div className="space-y-3">
            <button 
              onClick={resetQuiz}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
            >
              <RotateCcw className="w-5 h-5" />
              重新开始
            </button>
            
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">推荐复习资料</h3>
              <div className="grid grid-cols-1 gap-2">
                <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm transition-colors">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-500" />
                    非谓语动词详解
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
                <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm transition-colors">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-500" />
                    定语从句引导词辨析
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-bottom border-slate-200 sticky top-0 z-10 px-4 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">GrammarMaster</h1>
              <p className="text-xs text-slate-500 mt-1">英语语法填空互动练习</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">进度</p>
              <p className="text-sm font-black text-slate-700">{currentIndex + 1} / {questions.length}</p>
            </div>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Question Area */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div 
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <DifficultyBadge difficulty={currentQuestion.difficulty} />
                <CategoryBadge category={currentQuestion.category} />
              </div>

              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-medium leading-relaxed text-slate-800">
                  {currentQuestion.sentence.split('______').map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className={`inline-block min-w-[120px] border-b-2 mx-2 text-center transition-all duration-300 ${
                          isSubmitted 
                            ? (selectedOption === currentQuestion.correctAnswer ? 'text-emerald-600 border-emerald-600' : 'text-rose-600 border-rose-600')
                            : (selectedOption ? 'text-blue-600 border-blue-600' : 'text-slate-300 border-slate-300')
                        }`}>
                          {selectedOption || '______'}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isCorrect = option === currentQuestion.correctAnswer;
                  const isSelected = option === selectedOption;
                  
                  let buttonClass = "p-4 rounded-2xl border-2 text-left font-bold transition-all flex items-center justify-between ";
                  
                  if (isSubmitted) {
                    if (isCorrect) {
                      buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                    } else if (isSelected) {
                      buttonClass += "bg-rose-50 border-rose-500 text-rose-700";
                    } else {
                      buttonClass += "bg-white border-slate-100 text-slate-400 opacity-50";
                    }
                  } else {
                    if (isSelected) {
                      buttonClass += "bg-blue-50 border-blue-500 text-blue-700 shadow-md";
                    } else {
                      buttonClass += "bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50";
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isSubmitted}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {isSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                      {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 flex items-center justify-between">
                <div className="text-sm text-slate-400 font-medium">
                  {isSubmitted ? (
                    selectedOption === currentQuestion.correctAnswer ? (
                      <span className="text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> 回答正确！
                      </span>
                    ) : (
                      <span className="text-rose-600 flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> 回答错误，请看解析。
                      </span>
                    )
                  ) : (
                    <span>请选择最合适的选项</span>
                  )}
                </div>
                
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedOption}
                    className={`px-8 py-3 rounded-2xl font-bold transition-all ${
                      selectedOption 
                        ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    提交答案
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
                  >
                    {currentIndex < questions.length - 1 ? '下一题' : '查看结果'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Explanation Sidebar */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 sticky top-24"
                >
                  <div className="flex items-center gap-2 mb-4 text-blue-600">
                    <Info className="w-5 h-5" />
                    <h3 className="font-bold">语法详解卡片</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">正确答案</p>
                      <p className="text-lg font-bold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl inline-block">
                        {currentQuestion.correctAnswer}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">语法规则</p>
                      <p className="text-slate-700 leading-relaxed text-sm">
                        {currentQuestion.explanation.rule}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">经典例句</p>
                      <div className="bg-slate-50 p-3 rounded-xl border-l-4 border-blue-400 italic text-sm text-slate-600">
                        "{currentQuestion.explanation.example}"
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-2">易错辨析</p>
                      <p className="text-slate-600 text-sm">
                        {currentQuestion.explanation.commonPitfall}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-center items-center justify-center text-center h-full min-h-[300px]">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <BookOpen className="w-6 h-6 text-slate-300" />
                    </div>
                    <p className="text-slate-400 text-sm font-medium">提交答案后<br />此处将显示详细语法解析</p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
