import React, { useEffect, useRef } from "react";

const TextLayer = ({
  id,
  content,
  onChange,
  style = {},
  editable = false,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}) => {
  const divRef = useRef(null);

  useEffect(() => {
    if (editable && divRef.current) {
      const element = divRef.current;
      element.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(element);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }, [editable]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (!editable) return;

    const selection = window.getSelection();
    const element = divRef.current;
    if (selection?.rangeCount && element) {
      const range = selection.getRangeAt(0);
      if (range.endOffset - range.startOffset === element.textContent?.length) {
        // Move caret to end if all text is selected
        const newRange = document.createRange();
        newRange.selectNodeContents(element);
        newRange.collapse(false);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    }
  };

  return (
    <div
      data-text-id={id}
      ref={divRef}
      contentEditable={editable}
      onClick={handleClick}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      style={{
        boxShadow: "none",
        outline: "none",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: content }}
      className="designcombo_textLayer"
    />
  );
};

export default TextLayer;
