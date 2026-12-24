/** The message the contact form starts with when a visitor chose a cat, or "" without a known cat. */
export function adoptionMessage(cats, id) {
  const cat = cats.find((c) => String(c.id) === id);
  return cat ? `Hello, I would like to adopt ${cat.name} (${cat.breed}).` : "";
}
