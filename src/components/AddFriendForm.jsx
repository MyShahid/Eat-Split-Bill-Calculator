import { useState } from "react";

/**
 * Simple form to add a friend by name.
 */
export default function AddFriendForm({ onAddFriend }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAddFriend(trimmed);
    setName("");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add Friend</h2>
      <div className="field">
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Rahul"
          autoComplete="off"
        />
      </div>
      <button className="btn btn-primary" type="submit">Add</button>
    </form>
  );
}
