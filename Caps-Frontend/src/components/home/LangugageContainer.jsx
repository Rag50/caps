import React from 'react'

const languagesData = [
  // Row 1 (slides left)
  [
    { name: 'Hindi', emoji: '🇮🇳', flag: 'Hindi' },
    { name: 'English', emoji: '🇺🇸', flag: 'English' },
    { name: 'Kannada', emoji: '🐘', flag: 'Kannada' },
    { name: 'Urdu', emoji: '🕌', flag: 'Urdu' },
    { name: 'Hinglish', emoji: '🇺🇸 + 🇮🇳', flag: 'Hinglish' },
    { name: 'Tamil', emoji: '🇮🇳', flag: 'Tamil' },
    { name: 'Bengali', emoji: '🐯', flag: 'Bengali' },
    { name: 'Punjabi', emoji: '🌻', flag: 'Punjabi' },
    { name: 'Gujarati', emoji: '🦁', flag: 'Gujarati' },
    { name: 'Marathi', emoji: '🇮🇳', flag: 'Marathi' },
    { name: 'Telugu', emoji: '🇮🇳', flag: 'Telugu' },
    { name: 'Malayalam', emoji: '🇮🇳', flag: 'Malayalam' },
  ],
  // Row 2 (slides right)
  [
  { name: 'Gujarati', emoji: '🦁', flag: 'Gujarati' },
  { name: 'Malayalam', emoji: '🇮🇳', flag: 'Malayalam' },
  { name: 'Kannada', emoji: '🐘', flag: 'Kannada' },
  { name: 'Tamil', emoji: '🇮🇳', flag: 'Tamil' },
  { name: 'Urdu', emoji: '🕌', flag: 'Urdu' },
  { name: 'English', emoji: '🇺🇸', flag: 'English' },
  { name: 'Punjabi', emoji: '🌻', flag: 'Punjabi' },
  { name: 'Hindi', emoji: '🇮🇳', flag: 'Hindi' },
  { name: 'Bengali', emoji: '🐯', flag: 'Bengali' },
  { name: 'Telugu', emoji: '🇮🇳', flag: 'Telugu' },
  { name: 'Hinglish', emoji: '🇺🇸 + 🇮🇳', flag: 'Hinglish' },
  { name: 'Marathi', emoji: '🇮🇳', flag: 'Marathi' },
],
  // Row 3 (slides left)
  [
  { name: 'Tamil', emoji: '🇮🇳', flag: 'Tamil' },
  { name: 'Gujarati', emoji: '🦁', flag: 'Gujarati' },
  { name: 'Malayalam', emoji: '🇮🇳', flag: 'Malayalam' },
  { name: 'Hinglish', emoji: '🇺🇸 + 🇮🇳', flag: 'Hinglish' },
  { name: 'Telugu', emoji: '🇮🇳', flag: 'Telugu' },
  { name: 'Kannada', emoji: '🐘', flag: 'Kannada' },
  { name: 'English', emoji: '🇺🇸', flag: 'English' },
  { name: 'Punjabi', emoji: '🌻', flag: 'Punjabi' },
  { name: 'Urdu', emoji: '🕌', flag: 'Urdu' },
  { name: 'Hindi', emoji: '🇮🇳', flag: 'Hindi' },
  { name: 'Bengali', emoji: '🐯', flag: 'Bengali' },
  { name: 'Marathi', emoji: '🇮🇳', flag: 'Marathi' },
]
];

// LanguagePill component
const LanguagePill = ({ language }) => (
  <div className="flex items-center gap-2 px-5 py-3 bg-white rounded-full md:px-10 md:py-6 whitespace-nowrap">
    <span className="text-xl md:text-3xl">{language.emoji}</span>
    <span className="font-medium text-md md:text-xl">{language.name}</span>
  </div>
);

// LanguageRow component
const LanguageRow = ({ languages, direction }) => {
  const animationClass = direction === 'left' ? 'animate-slide-left' : 'animate-slide-right';

  // Duplicate languages for seamless loop
  const duplicatedLanguages = [...languages, ...languages];

  return (
    <div className="w-full py-1 overflow-hidden md:py-2">
      <div className={`flex gap-2 md:gap-3 ${animationClass} min-w-max`}>
        {duplicatedLanguages.map((language, index) => (
          <LanguagePill key={`${language.name}-${index}`} language={language} />
        ))}
      </div>
    </div>
  );
};

const LangugageContainer = () => {
  return (
    <div className="relative bg-[linear-gradient(0deg,_#9FFF74_-19.4%,_#00BCA4_97.1%)] rounded-[24px] w-[348px] h-[340px] md:w-[630px] md:h-[600px] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-center mb-4 md:mb-8 mt-[30px] md:mt-[61px] px-4">
            <h1 
            className="text-[32px] md:text-[56px] font-bold text-language-text text-center leading-tight" 
            style={{ fontFamily: "Anton, sans-serif" }}
            >
            Supported Language
            </h1>
        </div>
      
        {/* Animated Language Rows */}
        <div className="flex flex-col justify-center flex-1 gap-1 md:gap-2">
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