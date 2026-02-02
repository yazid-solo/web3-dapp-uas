import { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const CONTRACT_ADDRESS = "0x6F87382A6BE119552B44aD1089E0cAA00815c311";

// ABI minimal (cukup untuk baca data)
const CONTRACT_ABI = [
  "function getDonationCount() view returns (uint256)",
  "function getDonation(uint256) view returns (address donor, uint256 amount, uint256 time)"
];

export default function App() {
  const [account, setAccount] = useState("");
  const [balanceEth, setBalanceEth] = useState("");
  const [donations, setDonations] = useState([]);
  const [error, setError] = useState("");

  const connectWallet = async () => {
    setError("");

    if (!window.ethereum) {
      setError("MetaMask belum terpasang di browser.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);

      // minta akses akun
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();
      setAccount(addr);

      // cek saldo
      const bal = await provider.getBalance(addr);
      setBalanceEth(ethers.formatEther(bal));

      // pastikan Sepolia
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== 11155111) {
        setError("Network belum Sepolia. Pindahkan MetaMask ke Sepolia dulu.");
      }
    } catch (e) {
      setError("Gagal connect wallet. Pastikan kamu klik 'Connect' di MetaMask, bukan Cancel.");
      console.error(e);
    }
  };

  const loadDonations = async () => {
    setError("");

    if (!window.ethereum) {
      setError("MetaMask belum terpasang.");
      return;
    }
    if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "ISI_DENGAN_ALAMAT_KONTRAK_SEPOLIA_KAMU") {
      setError("Alamat kontrak belum diisi di App.js.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

      const count = await contract.getDonationCount();
      const total = Number(count);

      const temp = [];
      for (let i = 0; i < total; i++) {
        const [donor, amount, time] = await contract.getDonation(i);
        temp.push({
          donor,
          amountEth: ethers.formatEther(amount),
          time: new Date(Number(time) * 1000).toLocaleString()
        });
      }

      setDonations(temp.reverse()); // biar terbaru di atas
    } catch (e) {
      setError("Gagal baca data kontrak. Cek: address benar, kontrak sudah di Sepolia, dan ABI cocok.");
      console.error(e);
    }
  };

  return (
    <div className="container">
      <h1>Soal 2 - Web3 DApp (Sepolia)</h1>

      <div className="card">
        <button className="btn" onClick={connectWallet}>
          {account ? "Wallet Tersambung" : "Connect MetaMask"}
        </button>

        {account && (
          <div className="info">
            <div><b>Alamat:</b> {account}</div>
            <div><b>Saldo:</b> {balanceEth} ETH</div>
          </div>
        )}

        {error && <div className="error">{error}</div>}
      </div>

      <div className="card">
        <div className="rowBetween">
          <h2>Daftar Donasi (dari Smart Contract)</h2>
          <button className="btn secondary" onClick={loadDonations}>
            Load Data
          </button>
        </div>

        {donations.length === 0 ? (
          <p className="muted">Belum ada data / belum di-load.</p>
        ) : (
          <ul className="list">
            {donations.map((d, idx) => (
              <li key={idx} className="listItem">
                <div><b>Donor:</b> {d.donor}</div>
                <div><b>Amount:</b> {d.amountEth} ETH</div>
                <div className="muted">{d.time}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}