import React, { useEffect, useRef, useState } from "react";

const TextLayer = ({ id, content,  style = {}, editable = false }) => {
  const [data, setData] = useState(content);
  const divRef = useRef(null);

  useEffect(() => {
    if (editable && divRef.current) {
      const element = divRef.current;
      element.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(element);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      const selection = window.getSelection();
      selection.removeAllRanges();
    }
  }, [editable]);

  useEffect(() => {
    if (data !== content) {
      setData(content);
    }
  }, [content]);

  const moveCaretToEnd = () => {
    if (divRef.current) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(divRef.current);
      range.collapse(false); // Collapse to the end of the content
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    const selection = window.getSelection();
    const element = divRef.current;

    if (selection?.rangeCount && element) {
      const range = selection.getRangeAt(0);
      if (range.endOffset - range.startOffset === element.textContent?.length) {
        moveCaretToEnd();
      }
    }
  };

  

  return (
    <div
      data-text-id={id}
      ref={divRef}
      contentEditable={editable}
      onInput={handleInput}
      onClick={handleClick}
      style={{
        height: "100%",
        boxShadow: "none",
        outline: "none",
        // ...style,
        pointerEvents: editable ? "auto" : "none",
        whiteSpace: "normal",
        width: "100%",
      }}
      dangerouslySetInnerHTML={{ __html: data }}
      className="designcombo_textLayer"
    />
  );
};

export default TextLayer;
