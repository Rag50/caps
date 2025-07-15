import React from 'react'

const languagesData = [
  // Row 1 (slides left)
  [
    { name: 'Hindi', emoji: '🇮🇳', flag: 'Hindi' },
    { name: 'English', emoji: '🇺🇸', flag: 'English' },
    { name: 'Kannada', emoji: '🐘', flag: 'Kannada' },
    { name: 'Spanish', emoji: '🇪🇸', flag: 'Spanish' },
    { name: 'French', emoji: '🇫🇷', flag: 'French' },
    { name: 'German', emoji: '🇩🇪', flag: 'German' },
    { name: 'Japanese', emoji: '🇯🇵', flag: 'Japanese' },
    { name: 'Korean', emoji: '🇰🇷', flag: 'Korean' },
  ],
  // Row 2 (slides right)
  [
    { name: 'Urdu', emoji: '🕌', flag: 'Urdu' },
    { name: 'Hinglish', emoji: '🇺🇸 + 🇮🇳', flag: 'Hinglish' },
    { name: 'Tamil', emoji: '🇮🇳', flag: 'Tamil' },
    { name: 'Arabic', emoji: '🇸🇦', flag: 'Arabic' },
    { name: 'Chinese', emoji: '🇨🇳', flag: 'Chinese' },
    { name: 'Portuguese', emoji: '🇵🇹', flag: 'Portuguese' },
    { name: 'Russian', emoji: '🇷🇺', flag: 'Russian' },
    { name: 'Italian', emoji: '🇮🇹', flag: 'Italian' },
  ],
  // Row 3 (slides left)
  [
    { name: 'Bengali', emoji: '🐯', flag: 'Bengali' },
    { name: 'Punjabi', emoji: '🌻', flag: 'Punjabi' },
    { name: 'Gujarati', emoji: '🦁', flag: 'Gujarati' },
    { name: 'Marathi', emoji: '🇮🇳', flag: 'Marathi' },
    { name: 'Telugu', emoji: '🇮🇳', flag: 'Telugu' },
    { name: 'Malayalam', emoji: '🇮🇳', flag: 'Malayalam' },
    { name: 'Dutch', emoji: '🇳🇱', flag: 'Dutch' },
    { name: 'Swedish', emoji: '🇸🇪', flag: 'Swedish' },
  ],
];

// LanguagePill component
const LanguagePill = ({ language }) => (
  <div className="flex items-center gap-2 px-4 py-2 rounded-full shadow-sm bg-language-pill text-language-pill-text md:px-6 md:py-3 whitespace-nowrap">
    <span className="text-lg md:text-xl">{language.emoji}</span>
    <span className="text-sm font-medium md:text-base">{language.name}</span>
  </div>
);

// LanguageRow component
const LanguageRow = ({ languages, direction }) => {
  const animationClass = direction === 'left' ? 'animate-slide-left' : 'animate-slide-right';

  // Duplicate languages for seamless loop
  const duplicatedLanguages = [...languages, ...languages, ...languages];

  return (
    <div className="w-full py-1 overflow-hidden md:py-2">
      <div className={`flex gap-2 md:gap-3 ${animationClass}`}>
        {duplicatedLanguages.map((language, index) => (
          <LanguagePill key={`${language.name}-${index}`} language={language} />
        ))}
      </div>
    </div>
  );
};

const LangugageContainer = () => {
  return (
    <div className="relative rounded-[24px] bg-gradient-language w-[348px] h-[340px] md:w-[630px] md:h-[600px] flex flex-col overflow-hidden">
      {/* Animated Language Rows */}
      <div className="flex flex-col justify-center flex-1 gap-1 px-4 md:gap-2">
        {languagesData.map((rowLanguages, index) => (
          <LanguageRow
            key={index}
            languages={rowLanguages}
            direction={index % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </div>
  );
}

export default LangugageContainer