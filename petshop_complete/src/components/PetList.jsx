import React from "react";
import PetItem from "./PetItem";

export default function PetList({ pets, onDelete, onToggleAdopt, onUpdate }) {
  return (
    <div className="pet-list">
      {pets.length === 0 ? (
        <p className="empty">Nenhum pet encontrado — adicione o primeiro!</p>
      ) : (
        <div className="grid">
          {pets.map(pet => (
            <PetItem
              key={pet.id}
              pet={pet}
              onDelete={() => onDelete(pet.id)}
              onToggle={() => onUpdate(pet.id, { adopted: !pet.adopted })}
              onUpdate={(updates) => onUpdate(pet.id, updates)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
