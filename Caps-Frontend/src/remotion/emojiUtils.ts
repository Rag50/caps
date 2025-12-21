import { EMOJI_TO_ANIMATED } from "./emojiMap";

export const extractEmojis = (text: string) => {
  const chars = Array.from(text); // unicode-safe
  return chars.filter((c) => EMOJI_TO_ANIMATED[c]);
};

export const stripEmojis = (text: string) =>
  Array.from(text)
    .filter((c) => !EMOJI_TO_ANIMATED[c])
    .join("");
