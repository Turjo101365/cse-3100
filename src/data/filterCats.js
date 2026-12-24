/** Cats whose name contains the search text, limited to one breed when it is given. */
export function filterCats(cats, { search = "", breed = "" } = {}) {
  const text = search.trim().toLowerCase();
  return cats.filter((cat) => cat.name.toLowerCase().includes(text) && (breed === "" || cat.breed === breed));
}

/** The breeds that occur in the list, once each and in alphabetical order. */
export function breedsOf(cats) {
  return [...new Set(cats.map((cat) => cat.breed))].sort();
}
