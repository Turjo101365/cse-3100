import React, { useEffect, useState } from "react";
import { cats as catsData } from "../data/cats";

export default function AvailableCats() {
  const [cats] = useState(catsData);
  const [breeds, setBreeds] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedBreed, setSelectedBreed] = useState("");

  useEffect(() => {
    const staticBreeds = [
      { id: "abys", name: "Abyssinian" },
      { id: "beng", name: "Bengal" },
      { id: "birm", name: "Birman" },
      { id: "bsho", name: "British Shorthair" },
      { id: "pers", name: "Persian" },
      { id: "siam", name: "Siamese" },
      { id: "sphy", name: "Sphynx" },
      { id: "pete", name: "Peterbald" }
    ];
    setBreeds(staticBreeds);
  }, []);

  const filteredCats = cats.filter(cat =>
    cat.name.toLowerCase().includes(search.toLowerCase()) &&
    (selectedBreed === "" || cat.breed === selectedBreed)
  );

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Available Cats</h2>

      {/* Filters */}
      <div className="d-flex gap-2 justify-content-center mb-4 flex-wrap">
        <select
          className="form-select"
          value={selectedBreed}
          onChange={(e) => setSelectedBreed(e.target.value)}
        >
          <option value="">All Breeds</option>
          {breeds.map(breed => (
            <option key={breed.id} value={breed.name}>{breed.name}</option>
          ))}
        </select>

        <input
          type="text"
          className="form-control"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="btn btn-primary" onClick={() => {}}>
          Search
        </button>
      </div>

      <hr />

      {/* Cat cards */}
      <div className="row">
        {filteredCats.map((cat) => (
          <div key={cat.id} className="col-md-3 col-sm-6 mb-4">
            <div className="card h-100">
              <img src={cat.image} alt={cat.name} className="card-img-top" />
              <div className="card-body text-center">
                <h5 className="card-title">{cat.name}</h5>
                <p className="card-text">Age: {cat.age}</p>
                <p className="card-text">Breed: {cat.breed}</p>
                <button className="btn btn-outline-primary" onClick={() => alert(`You clicked on ${cat.name}`)}>
                  Adopt Me
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
