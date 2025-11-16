import React, { useState, useMemo, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

type AspectRatio = '1:1' | '4:3' | '3:4' | '16:9' | '9:16';

const ImageStudio: React.FC = () => {
    const { t } = useLanguage();
    const [prompt, setPrompt] = useState('');
    const [lastPrompt, setLastPrompt] = useState('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const loadingIntervalRef = useRef<number | null>(null);

    const loadingMessages: string[] = useMemo(() => t('studioLoadingMessages') || [], [t]);

    useEffect(() => {
        if (isLoading && loadingMessages.length > 0) {
            let i = 0;
            setLoadingMessage(loadingMessages[0]);
            loadingIntervalRef.current = window.setInterval(() => {
                i = (i + 1) % loadingMessages.length;
                setLoadingMessage(loadingMessages[i]);
            }, 2500);
        } else if (loadingIntervalRef.current) {
            clearInterval(loadingIntervalRef.current);
            loadingIntervalRef.current = null;
        }
        return () => {
            if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
        };
    }, [isLoading, loadingMessages]);

    const handleGenerateImage = async (e?: React.FormEvent<HTMLFormElement>) => {
        if (e) e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setGeneratedImage(null);
        setError(null);
        setLastPrompt(prompt);

        if (!process.env.API_KEY) {
            setError("AI features are disabled. API Key is not configured.");
            setIsLoading(false);
            return;
        }

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const fullPrompt = `A digital comic book style illustration of: ${prompt}, dark ink outlines, vibrant flat colors, dramatic shading, dynamic composition.`;
            
            const response = await ai.models.generateImages({
                model: 'imagen-4.0-generate-001',
                prompt: fullPrompt,
                config: {
                    numberOfImages: 1,
                    outputMimeType: 'image/png',
                    aspectRatio: aspectRatio,
                },
            });

            if (response.generatedImages && response.generatedImages.length > 0) {
                const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
                const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
                setGeneratedImage(imageUrl);
            } else {
                throw new Error("No image data received from API. This might be due to safety policies.");
            }

        } catch (err) {
            console.error('Error generating image:', err);
            setError(t('studioError'));
        } finally {
            setIsLoading(false);
        }
    };

    const handleRetry = () => {
        setGeneratedImage(null);
        setError(null);
        // Do not clear prompt to allow user to edit
    };

    const handleSave = () => {
        if (!generatedImage) return;
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = `offline-me-studio-${lastPrompt.substring(0, 20).replace(/\s/g, '_')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(lastPrompt);
    };

    const aspectRatios: { value: AspectRatio; labelKey: string }[] = [
        { value: '1:1', labelKey: 'aspect_1_1' },
        { value: '4:3', labelKey: 'aspect_4_3' },
        { value: '3:4', labelKey: 'aspect_3_4' },
        { value: '16:9', labelKey: 'aspect_16_9' },
        { value: '9:16', labelKey: 'aspect_9_16' },
    ];

    return (
        <div className="max-w-5xl mx-auto animate-fade-in space-y-8">
            <div className="text-center">
                <div className="flex justify-center mb-4">
                    <Icon name="studio" className="h-20 w-20" />
                </div>
                <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('studioTitle')}</h2>
                <p className="mt-2 text-lg text-text-light">{t('studioSubtitle')}</p>
            </div>

            <form onSubmit={handleGenerateImage} className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 space-y-4">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('studioPlaceholder')}
                    className="w-full h-24 bg-gray-900/50 border border-border-light text-text-dark rounded-lg p-3 focus:ring-2 focus:ring-teal focus:outline-none resize-none"
                    disabled={isLoading}
                />
                <div className="space-y-3">
                    <label className="block text-sm font-medium text-text-light text-center">{t('studioAspectRatio')}</label>
                     <div className="flex flex-wrap justify-center gap-2">
                        {aspectRatios.map(({ value, labelKey }) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() => setAspectRatio(value)}
                                disabled={isLoading}
                                className={`px-4 py-1.5 text-sm font-bold rounded-full transition-all duration-300 disabled:opacity-50 ${
                                    aspectRatio === value 
                                    ? 'bg-gradient-to-r from-teal to-violet text-white shadow-lg' 
                                    : 'bg-surface/50 text-text-dark hover:bg-white/10'
                                }`}
                            >
                                {t(labelKey)}
                            </button>
                        ))}
                    </div>
                </div>
                <button type="submit" disabled={isLoading || !prompt.trim()} className="w-full bg-gradient-to-r from-teal to-violet text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none">
                    {isLoading ? t('loadingContent') : t('studioButton')}
                </button>
            </form>

            {isLoading && (
                <div className="text-center p-8 bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-lg animate-pulse">
                    <p className="text-lg text-text-dark font-semibold">{loadingMessage}</p>
                    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-teal mx-auto mt-4"></div>
                </div>
            )}

            {error && !isLoading && (
                <div className="text-center p-6 bg-danger-light rounded-lg shadow-lg">
                    <p className="text-red-300 font-semibold">{error}</p>
                </div>
            )}

            {generatedImage && !isLoading && (
                <div className="bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 space-y-4 animate-fade-in">
                    <h3 className="text-2xl font-bold text-text-dark text-center">{t('studioResultTitle')}</h3>
                    <div className="w-full bg-black/20 rounded-lg overflow-hidden border border-border-light" style={{ aspectRatio: aspectRatio.replace(':', '/') }}>
                        <img src={generatedImage} alt={lastPrompt} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button onClick={handleSave} className="flex-1 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105">{t('studioActionSave')}</button>
                        <button onClick={handleRetry} className="flex-1 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105">{t('studioActionRetry')}</button>
                        <button onClick={handleCopy} className="flex-1 bg-gradient-to-r from-teal to-violet text-white font-bold py-2 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105">{t('studioActionCopy')}</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageStudio;