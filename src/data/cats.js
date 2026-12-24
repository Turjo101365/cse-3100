/** Sample cats. The photos come from TheCatAPI and are examples, not pictures of the exact breed. */
const photo = (id) => `https://cdn2.thecatapi.com/images/${id}.jpg`;

export const cats = [
  { id: 1, name: "Whiskers", age: 2, breed: "Persian", image: photo("AkdUb5Ddk") },
  { id: 2, name: "Mittens", age: 1, breed: "Bengal", image: photo("J2PmlIizw") },
  { id: 3, name: "Shadow", age: 3, breed: "Siamese", image: photo("a9l") },
  { id: 4, name: "Pumpkin", age: 2, breed: "British Shorthair", image: photo("8a4") },
  { id: 5, name: "Luna", age: 1, breed: "Sphynx", image: photo("as0") },
  { id: 6, name: "Oliver", age: 4, breed: "Peterbald", image: photo("aqr") },
  { id: 7, name: "Bella", age: 2, breed: "Birman", image: photo("8pg") },
  { id: 8, name: "Leo", age: 3, breed: "Abyssinian", image: photo("0XYvRd7oD") },
  { id: 9, name: "Milo", age: 1, breed: "Persian", image: photo("il") },
  { id: 10, name: "Simba", age: 2, breed: "Bengal", image: photo("eal") },
  { id: 11, name: "Nala", age: 3, breed: "Siamese", image: photo("6g9") },
  { id: 12, name: "Coco", age: 1, breed: "Sphynx", image: photo("b3k") },
];

export const featuredCats = [
  { id: 101, name: "Tiger", age: "3 months", image: photo("6v7") },
  { id: 102, name: "Mittens", age: "2 months", image: photo("J2PmlIizw") },
  { id: 103, name: "Shadow", age: "5 months", image: photo("bct") },
  { id: 104, name: "Luna", age: "1 month", image: photo("as0") },
];
