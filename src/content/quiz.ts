import quizData from "../../content/quizzes/v1/beginner-knowledge.json";

export type QuizQuestion = (typeof quizData.questions)[number];
export const beginnerQuiz = quizData;
