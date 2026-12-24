import { useState } from "react";
import { Link } from "react-router-dom";
import { cats } from "../data/cats";
import { breedsOf, filterCats } from "../data/filterCats";

const breeds = breedsOf(cats);

export default function AvailableCats() {
  const [search, setSearch] = useState("");
  const [selectedBreed, setSelectedBreed] = useState("");
  const filteredCats = filterCats(cats, { search, breed: selectedBreed });

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Available Cats</h2>

      {/* Filters */}
      <div className="d-flex gap-2 justify-content-center mb-4 flex-wrap">
        <select
          className="form-select w-auto"
          aria-label="Breed"
          value={selectedBreed}
          onChange={(e) => setSelectedBreed(e.target.value)}
        >
          <option value="">All Breeds</option>
          {breeds.map((breed) => (
            <option key={breed} value={breed}>{breed}</option>
          ))}
        </select>

        <input
          type="search"
          className="form-control w-auto"
          aria-label="Search by name"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <hr />
      <p className="text-center text-muted" role="status">
        {filteredCats.length === 0
          ? "No cats match. Try another name or breed."
          : `${filteredCats.length} of ${cats.length} cats`}
      </p>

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
                <Link to={`/contact?cat=${cat.id}`} className="btn btn-outline-primary" aria-label={`Adopt ${cat.name}`}>
                  Adopt Me
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
