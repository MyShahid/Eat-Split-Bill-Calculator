/**
 * Shows all friends + their balance line.
 * Clicking a friend selects them to open the Split form.
 */
export default function FriendList({ friends, selectedFriendId, onSelectFriend, onDeleteFriend, }) {
  return (
    <div className="card">
      <h2>Friends</h2>
      <ul className="friend-list">
        {friends.map(friend => (
          <li
            key={friend.id}
            className={
              "friend-row" + (friend.id === selectedFriendId ? " active" : "")
            }
          >
            <div className="friend-info">
              <div className="friend-name">{friend.name}</div>
              <div className="friend-balance">
                {friend.balance === 0 && <span>All settled ✔</span>}
                {friend.balance > 0 && (
                  <span className="green">
                    {friend.name} owes you ₹{friend.balance.toFixed(0)}
                  </span>
                )}
                {friend.balance < 0 && (
                  <span className="red">
                    You owe {friend.name} ₹{Math.abs(friend.balance).toFixed(0)}
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button className="btn" onClick={() => onSelectFriend(friend.id)}>
                {friend.id === selectedFriendId ? "Close" : "Select"}
              </button>

              {/* NEW: Delete button */}
              <button
                className="btn btn-danger"
                onClick={() => {
                  if (confirm(`Delete ${friend.name}?`)) onDeleteFriend(friend.id);
                }}
                aria-label={`Delete ${friend.name}`}
                title="Delete friend"
              >
                Delete
              </button>
            </div>

            

          </li>
        ))}
      </ul>
    </div>
  );
}
