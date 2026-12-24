import { describe, expect, it } from "vitest";
import { cats, featuredCats } from "./cats";
import { breedsOf, filterCats } from "./filterCats";

const names = (list) => list.map((cat) => cat.name);

describe("filterCats", () => {
  it("returns every cat without filters", () => {
    expect(filterCats(cats)).toHaveLength(cats.length);
  });

  it("ignores case and spaces around the text", () => {
    expect(names(filterCats(cats, { search: "  LUNA " }))).toEqual(["Luna"]);
  });

  it("matches part of a name", () => {
    expect(names(filterCats(cats, { search: "il" }))).toEqual(["Milo"]);
  });

  it("combines the name with the breed", () => {
    expect(names(filterCats(cats, { breed: "Bengal" }))).toEqual(["Mittens", "Simba"]);
    expect(filterCats(cats, { search: "luna", breed: "Bengal" })).toEqual([]);
  });
});

describe("breedsOf", () => {
  it("lists each breed once, in order", () => {
    const breeds = breedsOf(cats);
    expect(new Set(breeds).size).toBe(breeds.length);
    expect([...breeds].sort()).toEqual(breeds);
    expect(breeds).toContain("Peterbald");
  });
});

describe("sample cats", () => {
  it("have unique ids and a photo", () => {
    const all = [...cats, ...featuredCats];
    expect(new Set(all.map((cat) => cat.id)).size).toBe(all.length);
    expect(all.every((cat) => cat.image.startsWith("https://"))).toBe(true);
  });
});
