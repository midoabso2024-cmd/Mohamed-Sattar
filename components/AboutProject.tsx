
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

const SectionSeparator: React.FC = () => (
    <div className="my-8">
        <hr className="border-t-2 border-border-light opacity-30" />
    </div>
);

const AboutProject: React.FC = () => {
    const { t } = useLanguage();
    const content = t('aboutProjectContent');

    const parseContent = (text: string) => {
        const lines = text.split('\n').filter(line => line.trim() !== '');
        const elements: React.ReactNode[] = [];
        let listType: 'ul' | 'ol' | null = null;
        let listItems: React.ReactNode[] = [];
        let sectionCounter = 0;

        const closeList = () => {
            if (listType === 'ul') {
                elements.push(<ul key={`ul-${elements.length}`} className="space-y-3 mb-4 pe-4">{listItems}</ul>);
            } else if (listType === 'ol') {
                elements.push(<ol key={`ol-${elements.length}`} className="list-decimal list-inside space-y-3 mb-4 pe-4">{listItems}</ol>);
            }
            listItems = [];
            listType = null;
        };

        const formatLine = (line: string) => {
            // Changed text-teal to text-text-dark (white) for bolded text
            const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-dark font-bold">$1</strong>');
            return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
        };

        lines.forEach((line, index) => {
            if (line.startsWith('# ')) {
                closeList();
                elements.push(<h1 key={index} className="text-3xl text-center md:text-4xl font-bold text-text-dark mb-6">{formatLine(line.substring(2))}</h1>);
            } else if (line.startsWith('## ')) {
                closeList();
                if (sectionCounter > 0) {
                    elements.push(<SectionSeparator key={`sep-${index}`} />);
                }
                elements.push(<h2 key={index} className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal to-violet text-transparent bg-clip-text mt-6 mb-4">{formatLine(line.substring(3))}</h2>);
                sectionCounter++;
            } else if (line.startsWith('*   ')) {
                if (listType !== 'ul') {
                    closeList();
                    listType = 'ul';
                }
                listItems.push(
                    <li key={index} className="text-text-light text-lg leading-loose flex items-start gap-3">
                        <Icon name="bullet-circle" className="h-6 w-6 mt-2 flex-shrink-0" />
                        <span>{formatLine(line.substring(4))}</span>
                    </li>
                );
            } else if (/^\d+\.\s+/.test(line)) {
                 if (listType !== 'ol') {
                    closeList();
                    listType = 'ol';
                }
                listItems.push(<li key={index} className="text-text-light text-lg leading-loose">{formatLine(line.replace(/^\d+\.\s+/, ''))}</li>);
            } else {
                closeList();
                elements.push(<p key={index} className="mb-4 text-text-light text-lg leading-loose">{formatLine(line)}</p>);
            }
        });

        closeList();
        return elements;
    };


    return (
        <div className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-text-dark uppercase tracking-wider">{t('pageTitle_about')}</h2>
                <p className="mt-2 text-lg text-text-light">{t('aboutSubtitle')}</p>
            </div>
            <div className="max-w-5xl mx-auto bg-surface/50 backdrop-blur-lg border border-border-light p-6 md:p-8 rounded-2xl shadow-xl">
                 <img
                    src="https://lh6.googleusercontent.com/proxy/W3149IQ94VKuf_x2f6w2eVnMAVfLzSRmM5-r4r3WbdbXts7E33pyNg0i0iSkkWBOwEUPPBk6Wr9kUbMhSEzZ"
                    alt={t('aboutFacultyLogoAlt')}
                    className="h-32 w-32 md:h-40 md:w-40 mb-8 mx-auto rounded-full shadow-[0_0_25px_rgba(59,130,246,0.4)] border-2 border-teal/50"
                  />
                {parseContent(content)}
            </div>
        </div>
    );
};

export default AboutProject;