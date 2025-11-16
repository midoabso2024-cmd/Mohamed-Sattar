

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { CharacterProfile } from '../types';
import Icon, { IconName } from './Icon';

const CharacterProfiles: React.FC = () => {
    const { t } = useLanguage();
    const characters: CharacterProfile[] = t('characters');

    return (
        <div className="relative py-12 rounded-lg overflow-hidden">
             <div className="absolute inset-0">
                <img
                    src="https://scontent.fcai20-3.fna.fbcdn.net/v/t39.30808-6/581931622_122098457799122002_7184568126858717805_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=xeJVgiFVLwsQ7kNvwF681Zh&_nc_oc=AdlRFi3DLuKmIsa0_JVg0YNv0QmHrVD7LMut1sco1QjRHEfH3R37OpSTq4iKSxtyrvI&_zt=23&_nc_ht=scontent.fcai20-3.fna&_nc_gid=lJGVQFrqirTP4pFlv24exA&oh=00_AfgNGRjYt5-eikgrdP6gezjgbEV3e9nl7lzwcziH0OfVKA&oe=691D4E0A"
                    alt=""
                    className="w-full h-full object-cover filter blur-xl scale-110"
                />
                <div className="absolute inset-0 bg-cream/80 backdrop-blur-sm"></div>
            </div>
            <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 text-text-dark uppercase tracking-wider">{t('characterProfilesTitle')}</h3>
                <div className="flex flex-wrap justify-center gap-6">
                    {characters.map((char) => (
                        <div key={char.id} className="bg-surface/50 backdrop-blur-md border border-border-light rounded-lg shadow-xl p-4 text-center transition-transform transform hover:-translate-y-2 w-56">
                            <div 
                                style={{
                                    backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)`
                                }}
                                className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center"
                            >
                                <Icon name={`char-${char.id}` as IconName} className="h-10 w-10" />
                            </div>
                            <h4 className="text-md font-bold text-text-dark">{char.name} ({t('age', { age: char.age })})</h4>
                            <p className="font-semibold my-1 text-xs min-h-[2rem] flex items-center justify-center bg-gradient-to-r from-teal to-violet text-transparent bg-clip-text">{char.role}</p>
                            <p className="text-text-light text-xs">{char.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CharacterProfiles;