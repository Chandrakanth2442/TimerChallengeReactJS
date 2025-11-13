import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const ResultModal = forwardRef(function ResultModal(props, ref) {
  const { targetTime, remainingTime, onReset } = props;
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.abs(
    Math.round(1 - (remainingTime / (targetTime * 1000)) * 100)
  );

  return createPortal(
    <dialog className="result-modal" ref={dialog}>
      {userLost ? (
        <>
          <h2>You lost</h2>
          <p>
            The target time was <strong>{targetTime} seconds</strong>
          </p>
          <p>
            You stopped the timer with <strong>{formattedRemainingTime}</strong>
          </p>
          <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
          </form>
        </>
      ) : (
        <>
          <h2>You won</h2>
          <p>
            The target time was <strong>{targetTime} seconds</strong>
          </p>
          <p>
            You stopped the timer with <strong>{formattedRemainingTime}</strong>
          </p>
          <p>Your score is {score}</p>
          <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
          </form>
        </>
      )}
    </dialog>,
    document.getElementById("modal")
  );
});

export default ResultModal;
