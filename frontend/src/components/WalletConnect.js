import { ethers } from "ethers";

export default function WalletConnect({ onConnected, setError }) {
  const connectWallet = async () => {
    setError("");

    if (!window.ethereum) {
      setError("MetaMask belum terpasang di browser.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      // cek network Sepolia (biar aman)
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== 11155111) {
        setError("Network belum Sepolia. Pindahkan MetaMask ke Sepolia dulu.");
      }

      onConnected({ provider, address });
    } catch (e) {
      setError("Gagal connect wallet. Coba lagi dan pastikan izin koneksi disetujui.");
      console.error(e);
    }
  };

  return (
    <button className="btn" onClick={connectWallet}>
      Connect MetaMask
    </button>
  );
}
