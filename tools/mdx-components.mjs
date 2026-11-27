import React from "react";

function toData(value) {
  return encodeURIComponent(JSON.stringify(value));
}

export const mdxComponents = {
  QuizBlock: ({ question, options = [], answerIndex = 0, explanation = "" }) => {
    const payload = toData({ question, options, answerIndex, explanation });
    return React.createElement("div", {
      className: "lms-quiz-block",
      "data-quiz": payload
    });
  },
  ReflectionPrompt: ({ prompt, guidance = "" }) => {
    const payload = toData({ prompt, guidance });
    return React.createElement("div", {
      className: "lms-reflection-prompt",
      "data-reflection": payload
    });
  },
  CheckpointCallout: ({ title, body, status = "info" }) => {
    return React.createElement(
      "aside",
      { className: `lms-checkpoint lms-checkpoint-${status}` },
      React.createElement("h4", null, title),
      React.createElement("p", null, body)
    );
  },
  ProgressChecklist: ({ storageKey, items = [] }) => {
    const payload = toData({ storageKey, items });
    return React.createElement("div", {
      className: "lms-progress-checklist",
      "data-progress": payload
    });
  },
  CodePlaygroundPlaceholder: ({ language = "text", starter = "", task = "" }) => {
    const payload = toData({ language, starter, task });
    return React.createElement("div", {
      className: "lms-code-placeholder",
      "data-playground": payload
    });
  },
  ResourceCards: ({ resources = [] }) => {
    const payload = toData({ resources });
    return React.createElement("div", {
      className: "lms-resource-cards",
      "data-resources": payload
    });
  }
};
