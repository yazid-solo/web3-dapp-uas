# Soal 2 - Web3 DApp (Sepolia) | Local Deployment

## Identitas
- Nama: Muchamad Yazid Ardani
- NIM: 241111060
- Kelas: Informatika B

## Deskripsi Singkat
Aplikasi Web3 sederhana menggunakan React + Express + Ethers.js yang terhubung ke MetaMask pada jaringan Sepolia.
Frontend menampilkan alamat & saldo wallet, serta menampilkan daftar donasi/transaksi yang dibaca dari smart contract (Sepolia).
Backend menyediakan endpoint dummy GET /api/transactions.

## Struktur Folder
- frontend/ : React + Ethers.js (UI Web3)
- backend/ : Express API (dummy transactions)
- smart-contracts/ : Solidity smart contract (DonationContract)

## Prasyarat
- Node.js & npm
- MetaMask extension (browser)
- Network MetaMask: Sepolia testnet
- SepoliaETH (testnet) untuk gas fee

---

# Cara Menjalankan (Local)

## 1 Jalankan Backend (Express)
Masuk folder backend:
```bash
cd backend
npm install
npm start

Link_vercel = https://web3-dapp-uas.vercel.app/
Link_Github = https://github.com/yazid-solo/web3-dapp-uas