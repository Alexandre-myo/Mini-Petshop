import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import PetForm from "./components/PetForm";
import PetList from "./components/PetList";
import Footer from "./components/Footer";

const LOCAL_KEY = "petshop_pets_v1";

function App() {
  const [pets, setPets] = useState(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all, available, adopted
  const [sortBy, setSortBy] = useState("newest"); // newest, name-asc, age-asc

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(pets));
  }, [pets]);

  const addPet = (pet) => {
    setPets((prev) => [{ ...pet, id: Date.now() }, ...prev]);
  };

  const updatePet = (id, updates) => {
    setPets((prev) => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePet = (id) => {
    setPets((prev) => prev.filter(p => p.id !== id));
  };

  const filteredPets = () => {
    let result = [...pets];

    // filter
    if (filter === "available") result = result.filter(p => !p.adopted);
    if (filter === "adopted") result = result.filter(p => p.adopted);

    // search
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.breed.toLowerCase().includes(q) ||
          (p.owner && p.owner.toLowerCase().includes(q))
      );
    }

    // sort
    if (sortBy === "newest") result.sort((a,b) => b.id - a.id);
    else if (sortBy === "name-asc") result.sort((a,b) => a.name.localeCompare(b.name));
    else if (sortBy === "age-asc") result.sort((a,b) => (a.age || 0) - (b.age || 0));

    return result;
  };

  return (
    <div className="app">
      <Header
        query={query}
        setQuery={setQuery}
        filter={filter}
        setFilter={setFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <main className="main container">
        <section className="left">
          <h2>Registrar novo pet</h2>
          <PetForm addPet={addPet} />
        </section>

        <section className="right">
          <h2>Lista de pets</h2>
          <PetList
            pets={filteredPets()}
            onDelete={deletePet}
            onToggleAdopt={(id) => updatePet(id, (prev) => ({ adopted: !prev.adopted }))}
            onUpdate={updatePet}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
