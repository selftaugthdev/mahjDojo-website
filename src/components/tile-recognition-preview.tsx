"use client";

import { useEffect, useRef, useState } from "react";
import { tileRecognitionPreview } from "@/content/exercises";
import { evaluateTileRecognition } from "@/lib/exercise";
import { MahjongTile } from "./mahjong-tile";

export function TileRecognitionPreview() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string>();
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const exercise = tileRecognitionPreview[index];
  const evaluation = selected ? evaluateTileRecognition(exercise, selected) : null;

  useEffect(() => {
    if (!selected) return;
    feedbackRef.current?.focus({ preventScroll: true });
    const reducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    feedbackRef.current?.scrollIntoView?.({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
  }, [selected]);

  function choose(answer: string) {
    if (selected) return;
    setSelected(answer);
    if (answer === exercise.correctAnswer) setScore((value) => value + 1);
  }
  function next() {
    if (index === tileRecognitionPreview.length - 1) { setComplete(true); return; }
    setIndex((value) => value + 1); setSelected(undefined);
  }
  function restart() { setIndex(0); setSelected(undefined); setScore(0); setComplete(false); }

  if (complete) return <div className="exercise-card exercise-result" aria-live="polite"><p className="eyebrow">Session complete</p><h3>You recognized {score} of {tileRecognitionPreview.length} tiles.</h3><p>{score === tileRecognitionPreview.length ? "A sharp start. You are ready to explore the suits in more detail." : "Every tile gets easier with repetition. Review the visual clues, then try once more."}</p><button className="button button--primary" type="button" onClick={restart}>Practice again</button></div>;

  return <div className="exercise-card" aria-labelledby="exercise-question"><div className="exercise-topline"><span>Tile {index + 1} of {tileRecognitionPreview.length}</span><span>About 1 minute</span></div><div className="exercise-body"><div className="tile-stage"><MahjongTile tileId={exercise.tileId} /></div><div className="exercise-copy">
    <p className="eyebrow">Quick practice</p><h3 id="exercise-question">{exercise.question}</h3>
    <div className="choice-grid" role="group" aria-label="Answer choices">{exercise.choices.map((choice) => <button className={`choice${selected === choice ? " choice--selected" : ""}`} type="button" key={choice} onClick={() => choose(choice)} disabled={Boolean(selected)} aria-pressed={selected === choice}>{choice}</button>)}</div>
    {evaluation && <div ref={feedbackRef} tabIndex={-1} className={`feedback ${evaluation.correct ? "feedback--correct" : "feedback--incorrect"}`} role="status" aria-live="polite"><strong>{evaluation.correct ? "That’s it." : `Not quite — this is ${exercise.correctAnswer}.`}</strong><p>{evaluation.explanation}</p><button className="button button--small button--primary" type="button" onClick={next}>{index === tileRecognitionPreview.length - 1 ? "See my result" : "Next tile"}</button></div>}
  </div></div></div>;
}
