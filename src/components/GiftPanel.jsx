import { Buffer } from 'buffer'
import { Coins, ExternalLink, Gift, Wallet } from 'lucide-react'
import { useState } from 'react'
import './GiftPanel.css'

globalThis.Buffer = globalThis.Buffer || Buffer

function GiftPanel({ wedding, mintAddress }) {
  const [amount, setAmount] = useState('10')
  const [sender, setSender] = useState('')
  const [status, setStatus] = useState('')
  const [signature, setSignature] = useState('')
  const [isSending, setIsSending] = useState(false)

  const canSend = wedding.celebrantWallet && amount && Number(amount) > 0

  async function connectWallet() {
    if (!window.solana?.isPhantom) {
      setStatus('Install Phantom or another Solana wallet to gift BOBOOCOIN.')
      return null
    }

    const response = await window.solana.connect()
    setSender(response.publicKey.toBase58())
    return response.publicKey
  }

  async function sendGift(event) {
    event.preventDefault()
    setSignature('')
    setStatus('')

    if (!canSend) {
      setStatus('Create a wedding and add the celebrant wallet first.')
      return
    }

    try {
      setIsSending(true)
      const [
        {
          Connection,
          PublicKey,
          Transaction,
          clusterApiUrl,
        },
        {
          createAssociatedTokenAccountInstruction,
          createTransferCheckedInstruction,
          getAssociatedTokenAddress,
          getMint,
        },
      ] = await Promise.all([
        import('@solana/web3.js'),
        import('@solana/spl-token'),
      ])
      const connection = new Connection(clusterApiUrl('devnet'), 'confirmed')
      const senderPublicKey = sender
        ? new PublicKey(sender)
        : await connectWallet()

      if (!senderPublicKey) return

      const mint = new PublicKey(mintAddress)
      const recipient = new PublicKey(wedding.celebrantWallet)
      const mintInfo = await getMint(connection, mint)
      const senderTokenAccount = await getAssociatedTokenAddress(
        mint,
        senderPublicKey,
      )
      const recipientTokenAccount = await getAssociatedTokenAddress(
        mint,
        recipient,
      )
      const transaction = new Transaction()

      const recipientAccount = await connection.getAccountInfo(
        recipientTokenAccount,
      )

      if (!recipientAccount) {
        transaction.add(
          createAssociatedTokenAccountInstruction(
            senderPublicKey,
            recipientTokenAccount,
            recipient,
            mint,
          ),
        )
      }

      transaction.add(
        createTransferCheckedInstruction(
          senderTokenAccount,
          mint,
          recipientTokenAccount,
          senderPublicKey,
          BigInt(Math.round(Number(amount) * 10 ** mintInfo.decimals)),
          mintInfo.decimals,
        ),
      )

      transaction.feePayer = senderPublicKey
      transaction.recentBlockhash = (
        await connection.getLatestBlockhash()
      ).blockhash

      const result = await window.solana.signAndSendTransaction(transaction)
      await connection.confirmTransaction(result.signature, 'confirmed')

      setSignature(result.signature)
      setStatus('BOBOOCOIN gift sent on Solana devnet.')
    } catch (error) {
      setStatus(error.message || 'Unable to send the BOBOOCOIN gift.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <aside className="gift-panel">
      <div className="gift-heading">
        <div>
          <p className="section-label">BOBOOCOIN</p>
          <h2>Gift celebrant</h2>
        </div>
        <div className="coin-mark">
          <Coins size={22} aria-hidden="true" />
        </div>
      </div>

      <div className="token-card">
        <span>Mint address</span>
        <code>{mintAddress}</code>
      </div>

      <form className="gift-form" onSubmit={sendGift}>
        <label>
          Amount
          <input
            type="number"
            min="0"
            step="0.000001"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>

        <label>
          Celebrant wallet
          <input
            type="text"
            value={wedding.celebrantWallet}
            readOnly
            placeholder="Create a wedding first"
          />
        </label>

        <button type="button" className="wallet-button" onClick={connectWallet}>
          <Wallet size={18} aria-hidden="true" />
          {sender ? 'Wallet connected' : 'Connect wallet'}
        </button>

        <button type="submit" className="send-button" disabled={isSending}>
          <Gift size={18} aria-hidden="true" />
          {isSending ? 'Sending...' : 'Gift BOBOOCOIN'}
        </button>
      </form>

      {status && <p className="gift-status">{status}</p>}

      {signature && (
        <a
          className="explorer-link"
          href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={16} aria-hidden="true" />
          View devnet transaction
        </a>
      )}
    </aside>
  )
}

export default GiftPanel
