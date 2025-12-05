import React, { useState } from "react";

export default function PetItem({ pet, onDelete, onToggle, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: pet.name,
    breed: pet.breed,
    age: pet.age ?? "",
    description: pet.description ?? "",
    image: pet.image ?? "",
    owner: pet.owner ?? "",
    adopted: !!pet.adopted
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const save = () => {
    if (!form.name.trim() || !form.breed.trim()) {
      alert("Nome e raça são obrigatórios.");
      return;
    }
    onUpdate({
      name: form.name,
      breed: form.breed,
      age: form.age ? Number(form.age) : null,
      description: form.description,
      image: form.image,
      owner: form.owner,
      adopted: !!form.adopted
    });
    setEditing(false);
  };

  return (
    <article className={`card ${pet.adopted ? "adopted" : ""}`}>
      <div className="card-media">
        {pet.image ? (
          <img src={pet.image} alt={`Foto de ${pet.name}`} onError={(e)=> e.currentTarget.style.display='none'} />
        ) : (
          <div className="placeholder">Sem foto</div>
        )}
      </div>

      <div className="card-body">
        {editing ? (
          <>
            <input name="name" value={form.name} onChange={onChange} />
            <input name="breed" value={form.breed} onChange={onChange} />
            <div className="row">
              <input name="age" type="number" min="0" value={form.age} onChange={onChange} />
              <input name="owner" value={form.owner} onChange={onChange} placeholder="Responsável" />
            </div>
            <textarea name="description" value={form.description} onChange={onChange} rows="2" />
            <input name="image" value={form.image} onChange={onChange} placeholder="URL da imagem" />
            <label className="inline">
              <input type="checkbox" name="adopted" checked={form.adopted} onChange={onChange} />
              Adotado
            </label>

            <div className="actions">
              <button className="btn" onClick={() => setEditing(false)}>Cancelar</button>
              <button className="btn primary" onClick={save}>Salvar</button>
            </div>
          </>
        ) : (
          <>
            <h3 className="pet-name">{pet.name} {pet.adopted && <span className="badge">Adotado</span>}</h3>
            <p className="muted">{pet.breed} {pet.age ? `· ${pet.age} ano(s)` : ""}</p>
            {pet.owner && <p><strong>Responsável:</strong> {pet.owner}</p>}
            {pet.description && <p className="desc">{pet.description}</p>}

            <div className="actions">
              <button className="btn" onClick={() => setEditing(true)}>Editar</button>
              <button
                className={`btn ${pet.adopted ? "" : "primary"}`}
                onClick={() => onUpdate({ adopted: !pet.adopted })}
                title={pet.adopted ? "Marcar como disponível" : "Marcar como adotado"}
              >
                {pet.adopted ? "Disponibilizar" : "Marcar adotado"}
              </button>
              <button className="btn danger" onClick={() => {
                if (confirm(`Excluir ${pet.name}?`)) onDelete();
              }}>Excluir</button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
