import { useState, useRef } from "react";
import ResultModal from "./ResultModal.jsx";

export default function TimerChallenge({ title, targetTime }) {
  //   const [timerExpired, setTimerExpired] = useState();
  //   const [timerStarted, setTimerStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timer = useRef();

  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;
  const dialog = useRef();

  function handleStart() {
    // setTimerStarted(true);
    timer.current = setInterval(() => {
      setTimeRemaining((prev) => prev - 10);
    }, 10);
  }

  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  function handleStop() {
    // setTimerStarted(false);
    // setTimerExpired(false);
    // setTimeRemaining(false);
    clearInterval(timer.current);
    dialog.current.open();
  }

  return (
    <>
      {/* {timerExpired && (
        <ResultModal ref={dialog} targetTime={targetTime} result="lost" />
      )} */}
      <ResultModal
        ref={dialog}
        targetTime={targetTime}
        remainingTime={timeRemaining}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        {/* {timeRemaining == 0 && <p>You lost</p>} */}
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStop : handleStart}>
            {timerIsActive ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerIsActive ? "active" : undefined}>
          {timerIsActive ? "Timer is running" : "Timer inactive"}
        </p>
      </section>
    </>
  );
}
