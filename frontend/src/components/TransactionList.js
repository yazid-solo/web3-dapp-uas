/* eslint-disable no-undef */
import { ethers } from "ethers";

export default function TransactionList({ provider, contractAddress, contractAbi, setError }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadTransactions() {
    setError("");
    if (!provider) {
      setError("Wallet belum tersambung.");
      return;
    }

    try {
      setLoading(true);
      const contract = new ethers.Contract(contractAddress, contractAbi, provider);

      const count = await contract.getDonationCount();
      const total = Number(count);

      const temp = [];
      for (let i = 0; i < total; i++) {
        const [donor, amount, time] = await contract.getDonation(i);
        temp.push({
          donor,
          amountEth: ethers.formatEther(amount),
          time: new Date(Number(time) * 1000).toLocaleString(),
        });
      }

      setItems(temp.reverse());
    } catch (e) {
      setError("Gagal baca data smart contract. Cek ABI & alamat kontrak.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="rowBetween">
        <h2>Transaksi Smart Contract (Donasi)</h2>
        <button className="btn secondary" onClick={loadTransactions}>
          {loading ? "Loading..." : "Load Data"}
        </button>
      </div>

      {items.length === 0 ? (
        <p className="muted">Belum ada data / belum di-load.</p>
      ) : (
        <ul className="list">
          {items.map((t, idx) => (
            <li key={idx} className="listItem">
              <div><b>Donor:</b> {t.donor}</div>
              <div><b>Amount:</b> {t.amountEth} ETH</div>
              <div className="muted">{t.time}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
