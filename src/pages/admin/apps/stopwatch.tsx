import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";

const formatTime = (timeInSeconds: number) => {
  const hours = Math.floor(timeInSeconds / 3600);
  const minutes = Math.floor((timeInSeconds % 3600) / 60);
  const seconds = timeInSeconds % 60;

  const hoursInString = hours.toString().padStart(2, "0");
  const minutesInString = minutes.toString().padStart(2, "0");
  const secondsInString = seconds.toString().padStart(2, "0");

  return `${hoursInString}:${minutesInString}:${secondsInString}`;
};

const Stopwatch = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const resetHandler = () => {
    setTime(0);
    setIsRunning(false);
  };

  useEffect(() => {
    let intervalID: number | undefined;
    if (isRunning)
      intervalID = window.setInterval(() => {
        setTime((previous) => previous + 1);
      }, 1000);

    return () => {
      if (intervalID !== undefined) window.clearInterval(intervalID);
    };
  }, [isRunning]);

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Stopwatch"
          description="Keep track of time while you manage your store."
        />
        <div className="admin-route-content stopwatch-page-content">
          <section className="admin-app-card stopwatch-card">
            <div className="admin-app-card-heading">
              <span className="admin-app-card-kicker">FOCUS TOOL</span>
              <h2>Session timer</h2>
              <p>Start, pause, or reset your stopwatch at any time.</p>
            </div>

            <div className="stopwatch-display" role="timer">
              {formatTime(time)}
            </div>

            <div className="stopwatch-state">
              <span
                className={`stopwatch-state-indicator${
                  isRunning ? " is-running" : ""
                }`}
              />
              {isRunning ? "Timer running" : "Ready when you are"}
            </div>

            <div className="stopwatch-controls">
              <button
                type="button"
                className={`stopwatch-toggle${
                  isRunning ? " is-running" : ""
                }`}
                onClick={() => setIsRunning((previous) => !previous)}
              >
                {isRunning ? (
                  <Pause size={16} aria-hidden="true" />
                ) : (
                  <Play size={16} aria-hidden="true" />
                )}
                {isRunning ? "Pause" : "Start"}
              </button>
              <button
                type="button"
                className="stopwatch-reset"
                onClick={resetHandler}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Reset
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Stopwatch;
