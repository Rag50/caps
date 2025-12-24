import { EMOJI_TO_ANIMATED } from "./emojiMap";

export const extractEmojis = (text: string) => {
  // Match full emoji sequences (incl. ZWJ and variation selectors)
  const matches =
    text.match(/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu) ??
    [];
  return matches.filter((e) => EMOJI_TO_ANIMATED[e]);
};

export const stripEmojis = (text: string) =>
  text.replace(
    /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu,
    (match) => (EMOJI_TO_ANIMATED[match] ? "" : match),
  );
