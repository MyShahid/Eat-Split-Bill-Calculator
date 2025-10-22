import { useMemo, useState } from "react";

/**
 * Split form for a specific friend.
 * Inputs:
 *  - Total bill
 *  - My pay
 * Friend pay auto = total - myPay
 * On submit, we compute delta = myPay - (total/2)
 * and send {friendId, total, myPay} up.
 */
export default function SplitBillForm({ friend, onSplit }) {
  const [total, setTotal] = useState("");
  const [myPay, setMyPay] = useState("");

  const friendPay = useMemo(() => {
    const T = Number(total) || 0;
    const M = Number(myPay) || 0;
    const rest = T - M;
    return rest < 0 ? 0 : rest; // keep non-negative for display
  }, [total, myPay]);

  function handleSubmit(e) {
    e.preventDefault();

    const T = Number(total);
    const M = Number(myPay);

    if (!Number.isFinite(T) || !Number.isFinite(M)) return;
    if (T <= 0) return;
    if (M < 0 || M > T) return; // you can't pay negative or more than total

    onSplit({ friendId: friend.id, total: T, myPay: M });

    // Optional: reset
    setTotal("");
    setMyPay("");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Split with {friend.name}</h2>

      <div className="field">
        <label>Total bill (₹)</label>
        <input
          type="number"
          min="0"
          step="1"
          value={total}
          onChange={e => setTotal(e.target.value)}
          placeholder="e.g. 250"
        />
      </div>

      <div className="field">
        <label>Your pay (₹)</label>
        <input
          type="number"
          min="0"
          step="1"
          value={myPay}
          onChange={e => setMyPay(e.target.value)}
          placeholder="e.g. 50"
        />
      </div>

      <div className="field">
        <label>Friend pays (auto)</label>
        <input type="number" value={friendPay} readOnly />
      </div>

      {/* Hint text to show who will owe whom after split */}
      <OweHint total={total} myPay={myPay} friendName={friend.name} />

      <button className="btn btn-primary" type="submit">Split</button>
    </form>
  );
}

/**
 * Shows a live hint like:
 *  - "Aman owes you ₹75" or "You owe Aman ₹75"
 * based on current inputs.
 */
function OweHint({ total, myPay, friendName }) {
  const T = Number(total);
  const M = Number(myPay);

  if (!Number.isFinite(T) || !Number.isFinite(M) || T <= 0 || M < 0 || M > T) {
    return <p className="muted">Enter total and your pay to see who owes whom.</p>;
  }

  const fair = T / 2;
  const delta = M - fair; // same sign logic as balances

  if (delta > 0) {
    return <p className="green">{friendName} will owe you ₹{delta.toFixed(0)}</p>;
  } else if (delta < 0) {
    return <p className="red">You will owe {friendName} ₹{Math.abs(delta).toFixed(0)}</p>;
  }
  return <p>All settled evenly 🙂</p>;
}
