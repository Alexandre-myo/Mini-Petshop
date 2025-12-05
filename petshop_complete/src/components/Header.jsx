import React from "react";

export default function Header({ query, setQuery, filter, setFilter, sortBy, setSortBy }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <h1>PetShop<span className="dot">.</span></h1>
          <p className="subtitle">Encontre e gerencie pets para adoção</p>
        </div>

        <div className="controls">
          <input
            className="search"
            type="search"
            placeholder="Buscar por nome, raça ou responsável..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)} title="Filtrar">
            <option value="all">Todos</option>
            <option value="available">Disponíveis</option>
            <option value="adopted">Adotados</option>
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} title="Ordenar">
            <option value="newest">Mais recentes</option>
            <option value="name-asc">Nome (A → Z)</option>
            <option value="age-asc">Idade (crescente)</option>
          </select>
        </div>
      </div>
    </header>
  );
}
