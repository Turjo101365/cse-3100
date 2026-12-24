import { describe, expect, it } from "vitest";
import { cats } from "./cats";
import { adoptionMessage } from "./adoption";

describe("adoptionMessage", () => {
  it("names the chosen cat and its breed", () => {
    const [cat] = cats;
    expect(adoptionMessage(cats, String(cat.id))).toBe(`Hello, I would like to adopt ${cat.name} (${cat.breed}).`);
  });

  it("is empty without a cat or with an unknown one", () => {
    expect(adoptionMessage(cats, null)).toBe("");
    expect(adoptionMessage(cats, "no-such-cat")).toBe("");
  });
});
