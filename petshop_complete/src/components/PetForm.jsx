import React, { useState } from "react";

const empty = {
  name: "",
  breed: "",
  age: "",
  description: "",
  image: "",
  owner: "",
  adopted: false
};

export default function PetForm({ addPet }) {
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.breed.trim()) {
      alert("Nome e raça são obrigatórios.");
      return;
    }
    const petToAdd = {
      ...form,
      age: form.age ? Number(form.age) : null
    };
    addPet(petToAdd);
    setForm(empty);
    setEditingId(null);
  };

  return (
    <form className="pet-form" onSubmit={handleSubmit}>
      <label>
        Nome *
        <input name="name" value={form.name} onChange={onChange} placeholder="Ex: Bob" />
      </label>

      <label>
        Raça *
        <input name="breed" value={form.breed} onChange={onChange} placeholder="Ex: SRD, Poodle" />
      </label>

      <label>
        Idade (anos)
        <input name="age" type="number" min="0" value={form.age} onChange={onChange} />
      </label>

      <label>
        Responsável
        <input name="owner" value={form.owner} onChange={onChange} placeholder="Nome do responsável (opcional)" />
      </label>

      <label>
        Foto (URL)
        <input name="image" value={form.image} onChange={onChange} placeholder="https://..." />
      </label>

      <label>
        Descrição
        <textarea name="description" value={form.description} onChange={onChange} rows="3" />
      </label>

      <div className="form-row">
        <label className="inline">
          <input type="checkbox" name="adopted" checked={form.adopted} onChange={onChange} />
          Já adotado
        </label>

        <button type="submit" className="btn primary">Adicionar Pet</button>
      </div>
    </form>
  );
}
