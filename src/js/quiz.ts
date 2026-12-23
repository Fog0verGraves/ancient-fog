/**
 * Ancient Fog — Prehistoric India Quiz & Field Passport
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { Dinosaur } from "../types.js";
import type { StateStore } from "./state.js";

interface QuizQuestion {
  dino: Dinosaur;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizCallbacks {
  onDownloadPassport: (
    stats: {
      examinedCount: number;
      totalCount: number;
      bookmarkedCount: number;
      quizScore: number;
      quizTotal: number;
    },
    btn: HTMLButtonElement
  ) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions(dinosaurs: Dinosaur[]): QuizQuestion[] {
  const pool = shuffle(dinosaurs);
  const questions: QuizQuestion[] = [];

  const allRegions = Array.from(new Set(dinosaurs.map((d) => d.region)));
  const allFormations = Array.from(new Set(dinosaurs.map((d) => d.formation)));
  const allEras = Array.from(new Set(dinosaurs.map((d) => d.era)));

  for (let i = 0; i < 5 && i < pool.length; i++) {
    const dino = pool[i];
    const kind = i % 4;

    if (kind === 0) {
      const distractors = shuffle(allRegions.filter((r) => r !== dino.region)).slice(0, 3);
      questions.push({
        dino,
        prompt: `Where in India were fossils of ${dino.name} unearthed?`,
        options: shuffle([dino.region, ...distractors]),
        correctAnswer: dino.region,
        explanation: `${dino.name} comes from ${dino.region} (${dino.formation}). ${dino.discovery}`,
      });
    } else if (kind === 1) {
      const distractors = shuffle(allFormations.filter((f) => f !== dino.formation)).slice(0, 3);
      questions.push({
        dino,
        prompt: `Which geological formation preserved ${dino.name}?`,
        options: shuffle([dino.formation, ...distractors]),
        correctAnswer: dino.formation,
        explanation: `${dino.name} was recovered from the ${dino.formation} in ${dino.region}.`,
      });
    } else if (kind === 2) {
      const distractors = shuffle(allEras.filter((e) => e !== dino.era)).slice(0, 3);
      questions.push({
        dino,
        prompt: `During which geological era did ${dino.name} live?`,
        options: shuffle([dino.era, ...distractors]),
        correctAnswer: dino.era,
        explanation: `${dino.name} (${dino.group}) lived during the ${dino.era}.`,
      });
    } else {
      const others = shuffle(dinosaurs.filter((d) => d.id !== dino.id)).slice(0, 3);
      questions.push({
        dino,
        prompt: `Which Indian dinosaur matches this field note: "${dino.story.split(".")[0]}."?`,
        options: shuffle([dino.name, ...others.map((o) => o.name)]),
        correctAnswer: dino.name,
        explanation: `${dino.name} (${dino.region}) — ${dino.discovery}`,
      });
    }
  }

  return questions;
}

export function initQuiz(store: StateStore, callbacks: QuizCallbacks): void {
  const quizContainerEl = document.getElementById("quizContainer");
  if (!quizContainerEl) return;
  const quizContainer = quizContainerEl;

  const dinosaurs = store.getDinosaurs();
  let questions = buildQuestions(dinosaurs);
  let currentIndex = 0;
  let score = 0;
  let answeredCurrent = false;
  let selectedOption: string | null = null;

  function renderQuiz(): void {
    const state = store.getState();

    if (currentIndex >= questions.length) {
      quizContainer.innerHTML = `
        <div class="quiz-result">
          <p class="eyebrow">EXPEDITION COMPLETE</p>
          <h3 class="quiz-result-title">You scored ${score} out of ${questions.length}</h3>
          <p class="quiz-result-copy">
            You have examined <strong>${state.examinedIds.length} of ${dinosaurs.length}</strong> plates
            and bookmarked <strong>${state.bookmarkedIds.length}</strong> favorites in your Field Passport.
          </p>
          <div class="quiz-result-actions">
            <button type="button" class="btn-soft" id="quizDownloadPassportBtn">
              Download Naturalist Passport PNG
            </button>
            <button type="button" class="btn-outline" id="quizRestartBtn">
              Play Another 5 Questions
            </button>
          </div>
        </div>
      `;

      const passportBtn = quizContainer.querySelector(
        "#quizDownloadPassportBtn"
      ) as HTMLButtonElement | null;
      passportBtn?.addEventListener("click", () => {
        const s = store.getState();
        callbacks.onDownloadPassport(
          {
            examinedCount: s.examinedIds.length,
            totalCount: dinosaurs.length,
            bookmarkedCount: s.bookmarkedIds.length,
            quizScore: score,
            quizTotal: questions.length,
          },
          passportBtn
        );
      });

      quizContainer.querySelector("#quizRestartBtn")?.addEventListener("click", () => {
        questions = buildQuestions(dinosaurs);
        currentIndex = 0;
        score = 0;
        answeredCurrent = false;
        selectedOption = null;
        renderQuiz();
      });
      return;
    }

    const q = questions[currentIndex];
    const isCorrect = selectedOption === q.correctAnswer;

    quizContainer.innerHTML = `
      <div class="quiz-top-bar">
        <span class="pill-badge">Question ${currentIndex + 1} of ${questions.length}</span>
        <span class="pill-badge pill-sage">Score: ${score}</span>
      </div>
      <h3 class="quiz-question">${q.prompt}</h3>
      <div class="quiz-options">
        ${q.options
          .map((opt) => {
            let cls = "quiz-option";
            if (answeredCurrent) {
              if (opt === q.correctAnswer) cls += " correct";
              else if (opt === selectedOption) cls += " wrong";
            }
            return `<button type="button" class="${cls}" ${answeredCurrent ? "disabled" : ""} data-opt="${opt.replace(/"/g, "&quot;")}">${opt}</button>`;
          })
          .join("")}
      </div>
      ${
        answeredCurrent
          ? `
        <div class="quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
          <p><strong>${isCorrect ? "Spot on!" : "Not quite."}</strong> ${q.explanation}</p>
          <div class="quiz-feedback-actions">
            <button type="button" class="btn-outline btn-sm" id="quizInspectBtn">
              Inspect Plate &rarr;
            </button>
            <button type="button" class="btn-soft btn-sm" id="quizNextBtn">
              ${currentIndex + 1 < questions.length ? "Next Question &rarr;" : "See Passport Score"}
            </button>
          </div>
        </div>
      `
          : ""
      }
    `;

    if (!answeredCurrent) {
      quizContainer.querySelectorAll<HTMLButtonElement>(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.opt || "";
          selectedOption = val;
          answeredCurrent = true;
          if (val === q.correctAnswer) score++;
          renderQuiz();
        });
      });
    } else {
      quizContainer.querySelector("#quizInspectBtn")?.addEventListener("click", () => {
        store.openModal(q.dino.id);
      });
      quizContainer.querySelector("#quizNextBtn")?.addEventListener("click", () => {
        currentIndex++;
        answeredCurrent = false;
        selectedOption = null;
        renderQuiz();
      });
    }
  }

  renderQuiz();
}
