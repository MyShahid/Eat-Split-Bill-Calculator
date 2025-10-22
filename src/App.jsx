import { useState } from "react";
import Header from "./components/Header.jsx";
import FriendList from "./components/FriendList.jsx";
import AddFriendForm from "./components/AddFriendForm.jsx";
import SplitBillForm from "./components/SplitBillForm.jsx";


/**
 * Balance convention (very important):
 *  - balance > 0  : friend owes ME (they should pay me)
 *  - balance < 0  : I owe friend (I should pay them)
 */
const initialFriends = [
  { id: crypto.randomUUID(), name: "Sana",   balance: 0 },
  { id: crypto.randomUUID(), name: "Aman",   balance: 50 },   // owes me ₹50
  { id: crypto.randomUUID(), name: "Neha",   balance: -120 }, // I owe ₹120
];

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [selectedFriendId, setSelectedFriendId] = useState(null);

  // Select/deselect a friend to show the Split form
  function handleSelectFriend(id) {
    setSelectedFriendId(cur => (cur === id ? null : id));
  }

  // Add a new friend (starts with balance 0)
  function handleAddFriend(name) {
    const newFriend = { id: crypto.randomUUID(), name, balance: 0 };
    setFriends(prev => [newFriend, ...prev]);
  }

  /**
   * Split logic:
   * Inputs from form: total, myPay
   * friendPay is auto = total - myPay
   * Fair share per person = total / 2
   *
   * If myPay > fairShare → friend owes me (delta = myPay - fairShare)
   * If myPay < fairShare → I owe friend (delta = myPay - fairShare is negative)
   * We ADD this delta to the friend's balance.
   *   balance += (myPay - fairShare)
   * Because positive => they owe me, negative => I owe them.
   */
  function handleSplit({ friendId, total, myPay }) {
    const fairShare = total / 2;
    const delta = myPay - fairShare;

    setFriends(prev =>
      prev.map(f =>
        f.id === friendId ? { ...f, balance: f.balance + delta } : f
      )
    );

    // After splitting, collapse the form
    setSelectedFriendId(null);
  }

  function handleDeleteFriend(id) {
  setFriends(prev => prev.filter(f => f.id !== id));
  setSelectedFriendId(cur => (cur === id ? null : cur)); // if deleted friend was open, close form
}

  const selectedFriend = friends.find(f => f.id === selectedFriendId) || null;

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="left">
          <AddFriendForm onAddFriend={handleAddFriend} />

          <FriendList
            friends={friends}
            selectedFriendId={selectedFriendId}
            onSelectFriend={handleSelectFriend}
            onDeleteFriend={handleDeleteFriend}
          />
        </section>

        <section className="right">
          {selectedFriend ? (
            <SplitBillForm friend={selectedFriend} onSplit={handleSplit} />
          ) : (
            <div className="placeholder">
              <p>Select a friend to split a bill</p>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Eat n Split</small>
      </footer>
    </div>
  );
}
