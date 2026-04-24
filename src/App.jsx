import { useEffect, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
    const [current, setCurrent] = useState(1);
    const [start, setStart] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [totalCircle, setTotalCircle] = useState(0);
    const [circles, setCircles] = useState([]);
    const [time, setTime] = useState(0);
    const [win, setWin] = useState(false);
    const [autoPlay, setAutoPlay] = useState(false);
    const [next, setNext] = useState(false);

    const timeoutRef = useRef(null);

    useEffect(() => {
        if (!start) return;
        const timer = setInterval(() => {
            setTime((prev) => prev + 0.1);
        }, 100);
        return () => clearInterval(timer);
    });

    const handlePlay = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setCurrent(1);
        setGameOver(false);
        setStart(true);
        setTime(0);
        setWin(false);
      setAutoPlay(false);
      setNext(true)
        const listCircles = [];
        for (let i = 0; i < totalCircle; i++) {
            listCircles.push({
                id: i + 1,
                x: Math.random() * (450 - 50),
                y: Math.random() * (480 - 50),
                z: totalCircle - i,
                isClick: false,
                displayTime: 0,
            });
        }
        setCircles(listCircles);
    };

    const handleClick = (id) => {
        if (!gameOver) {
            if (current !== id) {
                setGameOver(true);
                setStart(false);
                setCircles((prev) =>
                    prev.map((c) => {
                        return c.id === id
                            ? {
                                  ...c,
                                  isClick: true,
                                  displayTime: Date.now(),
                              }
                            : c;
                    }),
                );
                return;
            }

            setCircles((prev) =>
                prev.map((c) => {
                    return c.id === id
                        ? {
                              ...c,
                              isClick: true,
                              displayTime: Date.now(),
                          }
                        : c;
                }),
            );

            if (current == totalCircle) {
                timeoutRef.current = setTimeout(() => {
                    setWin(true);
                    setStart(false);
                }, 2000);
                return;
            }
            setCurrent((prev) => prev + 1);
        }
    };

    useEffect(() => {
        if (autoPlay && !gameOver && !win) {
            const timer = setInterval(() => {
                setCurrent((prev) => {
                    setCircles((circles) =>
                        circles.map((c) =>
                            c.id === prev
                                ? {
                                      ...c,
                                      isClick: true,
                                      displayTime: Date.now(),
                                  }
                                : c,
                        ),
                    );
                    if (prev == totalCircle) {
                        setNext(false);
                        if (!timeoutRef.current) {
                            timeoutRef.current = setTimeout(() => {
                                setStart(false);
                                setWin(true);
                            }, 2000);
                        }
                    }
                    return prev + 1;
                });
            }, 2000);
            return () => clearInterval(timer);
        }
    }, [autoPlay, gameOver, win]);

    return (
        <>
            <div className="container">
                <div className="table">
                    {gameOver ? (
                        <div className="title" style={{ color: "red" }}>
                            GAME OVER
                        </div>
                    ) : win ? (
                        <div className="title" style={{ color: "green" }}>
                            ALL CLEAR
                        </div>
                    ) : (
                        <div className="title">LET'S PLAY</div>
                    )}
                    <div className="point">
                        <p>Point:</p>
                        <input
                            type="number"
                            onChange={(e) => setTotalCircle(e.target.value)}
                        />
                    </div>
                    <div className="time">
                        <p>Time:</p>
                        <span>{time.toFixed(1)}s</span>
                    </div>
                    <div className="bar">
                        {start | gameOver | win ? (
                            <div>
                                <button className="btn" onClick={handlePlay}>
                                    Restart
                                </button>
                                {!(gameOver || win) ? (
                                    <button
                                        className="btn"
                                        onClick={() =>
                                            setAutoPlay((prev) => !prev)
                                        }
                                    >
                                        Auto Play {autoPlay ? "OFF" : "ON"}
                                    </button>
                                ) : (
                                    ""
                                )}
                            </div>
                        ) : (
                            <div>
                                <button className="btn" onClick={handlePlay}>
                                    Play
                                </button>
                            </div>
                        )}

                        {(start && next) && (
                            <div className="next"> Next: {current}</div>
                        )}
                    </div>
                    <div className="play-area">
                        {circles.map((c) => {
                            const count =
                                2 - (Date.now() - c.displayTime) / 1000;
                            return (
                                <button
                                    key={c.id}
                                    className={`circle ${c.isClick ? "fade-circle" : ""} ${gameOver ? "freeze" : ""}`}
                                    style={{
                                        position: "absolute",
                                        top: c.y,
                                        left: c.x,
                                        zIndex: c.z,
                                    }}
                                onClick={() => handleClick(c.id)}
                                disabled = {c.isClick}
                                >
                                    <div>{c.id}</div>
                                    <div>
                                        {" "}
                                        {c.isClick && (
                                            <div>{count.toFixed(1)}s</div>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
