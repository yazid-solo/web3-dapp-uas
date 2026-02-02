export default function BalanceDisplay({ address, balanceEth }) {
  if (!address) return null;

  const shortAddr = `${address.slice(0, 6)}...${address.slice(-4)}`;

  return (
    <div className="walletInfo">
      <div><b>Alamat:</b> {shortAddr}</div>
      <div><b>Saldo:</b> {balanceEth} ETH</div>
    </div>
  );
}
