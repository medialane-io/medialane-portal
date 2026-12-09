import { expect, test } from "bun:test";
import { TOPICS, questions } from "./questions";

const shown = TOPICS.flatMap((topic) => questions(...topic.ids));

test("every question is in one topic, and none is asked twice", () => {
  const asked = shown.map((item) => item.question);
  expect(new Set(asked).size).toBe(asked.length);
  const answers = shown.map((item) => item.answer);
  expect(new Set(answers).size).toBe(answers.length);
});

test("every answer belongs to a topic", async () => {
  const { ANSWERS } = await import("./questions");
  expect(TOPICS.flatMap((topic) => topic.ids).sort()).toEqual(Object.keys(ANSWERS).sort() as never);
});
