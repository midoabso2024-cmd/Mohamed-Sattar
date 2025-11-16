

import React, { useState, useMemo } from 'react';
import type { QuizQuestion, Section } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';


const Quiz: React.FC<{ navigateTo: (section: Section) => void }> = ({ navigateTo }) => {
    const { t } = useLanguage();
    const quizQuestions: QuizQuestion[] = t('quizQuestions');

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (score: number) => {
        const newAnswers = [...answers, score];
        setAnswers(newAnswers);
        if (currentQuestionIndex < quizQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setShowResult(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setAnswers([]);
        setShowResult(false);
    };

    const totalScore = useMemo(() => answers.reduce((acc, score) => acc + score, 0), [answers]);
    
    const percentage = useMemo(() => {
        if (!showResult || quizQuestions.length === 0) return 0;
        const minScore = quizQuestions.length * 1;
        const maxScore = quizQuestions.length * 3;
        if (maxScore === minScore) return 0;
        return Math.round(((totalScore - minScore) / (maxScore - minScore)) * 100);
    }, [showResult, totalScore, quizQuestions.length]);

    const result = useMemo(() => {
        if (!showResult) return null;
        const results = t('quizResults');
        
        if (percentage <= 33) return { 
            ...results.good, 
            progressColor: "#10B981",
            bgColor: "bg-gradient-to-br from-success-light to-transparent",
            textColor: "text-success-dark",
        };
        if (percentage <= 66) return { 
            ...results.warning, 
            progressColor: "#F59E0B",
            bgColor: "bg-gradient-to-br from-warning-light to-transparent",
            textColor: "text-yellow-200",
        };
        return { 
            ...results.danger, 
            progressColor: "#EF4444",
            bgColor: "bg-gradient-to-br from-danger-light to-transparent",
            textColor: "text-red-300",
        };
    }, [showResult, percentage, t]);


    return (
        <div className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 md:p-8 w-full flex flex-col transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex flex-col items-center text-center mb-6">
                <Icon name="article-psychology" className="h-16 w-16 mb-4" />
                <h3 className="text-2xl font-bold text-text-dark">{t('quizTitle')}</h3>
            </div>

            {!showResult ? (
                <div className="flex flex-col flex-grow">
                    <div className="text-center mb-4">
                        <p className="text-text-light">{t('quizProgress', { current: currentQuestionIndex + 1, total: quizQuestions.length })}</p>
                        <div className="w-full bg-border-light rounded-full h-2.5 mt-2">
                            <div className="bg-teal h-2.5 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}></div>
                        </div>
                    </div>
                    <p className="text-xl font-semibold text-center mb-6 text-text-dark min-h-[6rem] flex items-center justify-center">{quizQuestions[currentQuestionIndex].question}</p>
                    <div className="flex flex-col space-y-3 mt-auto">
                        {quizQuestions[currentQuestionIndex].options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswer(option.score)}
                                className="w-full text-lg bg-surface/50 border border-border-light text-text-dark font-semibold py-3 px-4 rounded-lg hover:bg-teal hover:text-white transition-all duration-200 transform hover:scale-105"
                            >
                                {option.text}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center flex flex-col items-center animate-fade-in flex-grow">
                    <div className="relative w-48 h-48">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                            <circle
                                className="text-border-light"
                                stroke="currentColor"
                                strokeWidth="12"
                                fill="transparent"
                                r="52"
                                cx="60"
                                cy="60"
                            />
                            <circle
                                stroke={result?.progressColor}
                                strokeWidth="12"
                                strokeLinecap="round"
                                fill="transparent"
                                r="52"
                                cx="60"
                                cy="60"
                                strokeDasharray={326.7}
                                strokeDashoffset={326.7 - (percentage / 100) * 326.7}
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div 
                            className="absolute inset-0 flex items-center justify-center"
                            style={{ color: result?.progressColor }}
                        >
                            <span className="text-6xl font-extrabold tracking-tighter">{percentage}</span>
                            <span className="text-2xl font-bold">%</span>
                        </div>
                    </div>
                    
                    <div className={`mt-6 p-4 rounded-lg w-full ${result?.bgColor}`}>
                        <h4 className={`text-2xl font-bold ${result?.textColor}`}>{result?.title}</h4>
                        <p className={`mt-2 ${result?.textColor}`}>{result?.description}</p>
                    </div>

                    <div className="mt-auto pt-6 w-full flex flex-col items-center gap-3">
                        <button
                            onClick={resetQuiz}
                            className="bg-gradient-to-r from-teal to-violet text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105"
                        >
                            {t('retakeQuizButton')}
                        </button>
                        {percentage > 33 && (
                            <div className="mt-4 w-full text-center">
                                <p className="text-sm text-text-light mb-2">{t('suggestionTitle')}</p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => navigateTo('insights')}
                                        className="flex-1 bg-slate-700/50 hover:bg-slate-700/80 text-text-light font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm"
                                    >
                                        {t('suggestionInsights')}
                                    </button>
                                    <button
                                        onClick={() => navigateTo('explore')}
                                        className="flex-1 bg-slate-700/50 hover:bg-slate-700/80 text-text-light font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm"
                                    >
                                        {t('suggestionLibrary')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const UsageTracker: React.FC<{ navigateTo: (section: Section) => void }> = ({ navigateTo }) => {
    const { t } = useLanguage();
    const hourRanges: { text: string; value: number, range: string }[] = t('usageTrackerHourRanges');
    const [selectedRange, setSelectedRange] = useState<{ text: string; value: number, range: string } | null>(null);

    const handleSelectRange = (range: { text: string; value: number, range: string }) => {
        setSelectedRange(range);
    };

    const resetTracker = () => {
        setSelectedRange(null);
    }

    const percentage = useMemo(() => {
        if (!selectedRange) return 0;
        return Math.round((selectedRange.value / 24) * 100);
    }, [selectedRange]);

    const result = useMemo(() => {
        if (!selectedRange) return null;
        const results = t('usageTrackerResults');
        if (percentage <= 20) return { ...results.good, color: "bg-success" };
        if (percentage <= 40) return { ...results.warning, color: "bg-warning" };
        return { ...results.danger, color: "bg-danger" };
    }, [selectedRange, percentage, t]);

    return (
        <div className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 md:p-8 w-full flex flex-col transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex flex-col items-center text-center mb-6">
                <Icon name="test-timer" className="h-16 w-16 mb-4" />
                <h3 className="text-2xl font-bold text-text-dark">{t('usageTrackerTitle')}</h3>
                <p className="text-text-light mt-1">{t('usageTrackerSubtitle')}</p>
            </div>

            {!result ? (
                 <div className="flex flex-col flex-grow justify-center">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {hourRanges.map((range) => (
                            <button
                                key={range.text}
                                onClick={() => handleSelectRange(range)}
                                className="w-full bg-surface/50 border border-border-light text-text-dark font-semibold py-3 px-2 rounded-lg hover:bg-magenta hover:text-white transition-all duration-200 transform hover:scale-105"
                            >
                                {range.text}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="animate-fade-in space-y-4 flex flex-col flex-grow">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-base font-medium text-text-dark">{result.title}</span>
                            <span className="text-sm font-medium text-text-dark">{percentage}%</span>
                        </div>
                        <div className="w-full bg-border-light rounded-full h-4" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                            <div className={`${result.color} h-4 rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
                        </div>
                         <p className="mt-2 text-sm text-text-light text-center">{result.description}</p>
                    </div>

                    <div className="text-center p-4 rounded-lg bg-black/20 w-full">
                        <p className="text-lg text-text-dark" dangerouslySetInnerHTML={{ __html: t('usageResultText', { range: selectedRange?.range })}} />
                        <p className="text-2xl font-bold text-magenta">{t('usageResultPercentage', { percentage })}</p>
                    </div>
                     <div className="text-center mt-auto pt-6 flex flex-col items-center gap-3">
                        <button
                            onClick={resetTracker}
                            className="bg-gradient-to-r from-teal to-violet text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105"
                        >
                            {t('retakeQuizButton')}
                        </button>
                        {percentage > 20 && (
                            <div className="mt-4 w-full text-center">
                                <p className="text-sm text-text-light mb-2">{t('suggestionTitle')}</p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => navigateTo('insights')}
                                        className="flex-1 bg-slate-700/50 hover:bg-slate-700/80 text-text-light font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm"
                                    >
                                        {t('suggestionInsights')}
                                    </button>
                                    <button
                                        onClick={() => navigateTo('explore')}
                                        className="flex-1 bg-slate-700/50 hover:bg-slate-700/80 text-text-light font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm"
                                    >
                                        {t('suggestionLibrary')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const InteractiveZone: React.FC<{ navigateTo: (section: Section) => void }> = ({ navigateTo }) => {
    const { t } = useLanguage();
    return (
      <>
        <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
                <Icon name="puzzle" className="h-20 w-20" />
            </div>
            <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('interactiveZoneTitle')}</h2>
            <p className="mt-2 text-lg text-text-light">{t('interactiveZoneSubtitle')}</p>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <Quiz navigateTo={navigateTo} />
              <UsageTracker navigateTo={navigateTo} />
          </div>
        </div>
      </>
    );
};

export default InteractiveZone;