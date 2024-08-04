import React, { useEffect } from "react";
import PropTypes from "prop-types";

const Toast = (props) => {
  const { destroy, content, title, duration = 0, id } = props;

  useEffect(() => {
    if (!duration) return;

    const timer = setTimeout(() => {
      destroy();
    }, duration);

    return () => clearTimeout(timer);
  }, [destroy, duration]);

  return (
    <>
      <div>
        <div className="toast-header">
          <div>
            {title} {id}
          </div>
          <button onClick={destroy}>X</button>
        </div>
        <div className={"toast-body"}>{content}</div>
      </div>
    </>
  );
};

Toast.propTypes = {
  id: PropTypes.string.isRequired,
  destroy: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  duration: PropTypes.number,
};

export default Toast;
