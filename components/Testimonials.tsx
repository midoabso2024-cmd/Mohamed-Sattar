

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

interface Testimonial {
    quote: string;
    author: string;
}

const Testimonials: React.FC = () => {
    const { t } = useLanguage();
    const testimonials: Testimonial[] = t('testimonials');

    return (
        <div className="py-16">
            <div className="text-center mb-12">
                <div className="flex justify-center mb-4">
                    <Icon name="user" className="h-20 w-20" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('testimonialsTitle')}</h2>
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-surface/50 backdrop-blur-md border border-border-light p-6 rounded-lg shadow-lg flex flex-col text-center items-center transition-all duration-300 transform hover:-translate-y-1">
                        <p className="text-text-dark italic text-lg flex-grow">"{testimonial.quote}"</p>
                        <p className="mt-4 font-bold text-teal">- {testimonial.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;