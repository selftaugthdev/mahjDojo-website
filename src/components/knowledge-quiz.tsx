"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { beginnerQuiz } from "@/content/quiz";
import { quizRecommendations, scoreQuiz, topicResults, type QuizAnswer } from "@/lib/quiz";

const STORAGE_KEY = "mahjdojo:quiz:beginner-knowledge:v1";

export function KnowledgeQuiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selected, setSelected] = useState<string>();
  const [ready, setReady] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const questions = beginnerQuiz.questions;
  const complete = index >= questions.length;
  const question = questions[index];

  useEffect(() => {
    try { const saved = sessionStorage.getItem(STORAGE_KEY); if (saved) { const state = JSON.parse(saved) as { index: number; answers: QuizAnswer[]; selected?: string }; setIndex(Math.min(state.index, questions.length)); setAnswers(state.answers ?? []); setSelected(state.selected); } } catch { /* session storage is an enhancement */ }
    setReady(true);
  }, [questions.length]);
  useEffect(() => { if (!ready) return; try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ index, answers, selected })); } catch { /* session storage is an enhancement */ } }, [answers, index, ready, selected]);
  useEffect(() => { if (selected) feedbackRef.current?.focus(); }, [selected]);

  function choose(answer: string) { if (selected || !question) return; setSelected(answer); setAnswers((current) => [...current.filter((item) => item.questionId !== question.id), { questionId: question.id, answer }]); }
  function next() { setIndex((current) => current + 1); setSelected(undefined); }
  function retry() { setIndex(0); setAnswers([]); setSelected(undefined); try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* no-op */ } }

  if (!ready) return <div className="quiz-card" aria-busy="true">Loading your session…</div>;
  if (complete) {
    const score = scoreQuiz(questions, answers); const recommendations = quizRecommendations(questions, answers);
    return <section className="quiz-card quiz-result" aria-labelledby="quiz-result-title" aria-live="polite"><p className="eyebrow">Learning summary</p><h2 id="quiz-result-title">You answered {score} of {questions.length} correctly.</h2><p>This is a study check, not a certification. Use the topic notes to choose your next lesson.</p><h3>Topic feedback</h3><ul className="topic-results">{topicResults(questions, answers).map((result) => <li key={result.topic}><strong>{result.topic.replace("-", " ")}</strong><span>{result.correct} of {result.total} correct</span></li>)}</ul><h3>Recommended lessons</h3><ul>{recommendations.map((item) => <li key={item.lessonPath}><Link href={item.lessonPath}>Review {item.topic.replace("-", " ")}</Link></li>)}</ul><button className="button button--primary" type="button" onClick={retry}>Retry quiz</button></section>;
  }
  const correct = selected === question.correctAnswer;
  return <section className="quiz-card" aria-labelledby="quiz-question"><div className="quiz-progress"><span>Question {index + 1} of {questions.length}</span><progress value={index + (selected ? 1 : 0)} max={questions.length}>{index + (selected ? 1 : 0)} of {questions.length}</progress></div><p className="eyebrow">{question.topic.replace("-", " ")}</p><h2 id="quiz-question">{question.question}</h2><div className="quiz-choices" role="group" aria-label="Answer choices">{question.choices.map((choice) => <button key={choice} type="button" className={`choice${selected === choice ? " choice--selected" : ""}`} aria-pressed={selected === choice} disabled={Boolean(selected)} onClick={() => choose(choice)}>{choice}</button>)}</div>{selected && <div ref={feedbackRef} tabIndex={-1} className={`feedback ${correct ? "feedback--correct" : "feedback--incorrect"}`} role="status" aria-live="polite"><strong>{correct ? "Correct." : `Not quite. The answer is: ${question.correctAnswer}.`}</strong><p>{question.explanation}</p><button className="button button--small button--primary" type="button" onClick={next}>{index === questions.length - 1 ? "See my results" : "Next question"}</button></div>}</section>;
}
