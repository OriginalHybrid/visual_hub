import { useState } from "react";
import { VisualButton, VisualFrame } from "./shared";

type Entry = { txn: string; account: string; debit: number; credit: number };

const PAYMENT: Entry[] = [
  { txn: "Payment #1001", account: "Card clearing", debit: 100, credit: 0 },
  { txn: "Payment #1001", account: "Merchant payable", debit: 0, credit: 97 },
  { txn: "Payment #1001", account: "Fee revenue", debit: 0, credit: 3 },
];
const REFUND: Entry[] = [
  { txn: "Refund #1001-R", account: "Merchant payable", debit: 97, credit: 0 },
  { txn: "Refund #1001-R", account: "Fee revenue", debit: 3, credit: 0 },
  { txn: "Refund #1001-R", account: "Card clearing", debit: 0, credit: 100 },
];

const money = (value: number) => (value ? `$${value.toFixed(2)}` : "");

export default function LedgerTable() {
  const [refunded, setRefunded] = useState(false);
  const entries = refunded ? [...PAYMENT, ...REFUND] : PAYMENT;
  const totalDebit = entries.reduce((sum, entry) => sum + entry.debit, 0);
  const totalCredit = entries.reduce((sum, entry) => sum + entry.credit, 0);
  const balances = [...new Set(entries.map((entry) => entry.account))].map((account) => ({
    account,
    balance: entries.filter((entry) => entry.account === account).reduce((sum, entry) => sum + entry.debit - entry.credit, 0),
  }));

  return (
    <VisualFrame
      title="Try it: post a refund"
      hint="Nothing is ever edited. A refund is new entries that reverse the payment — and debits always equal credits."
    >
      <div className="sd-ledger-wrap">
        <table className="sd-ledger">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Account</th>
              <th className="is-num">Debit</th>
              <th className="is-num">Credit</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index} className={index >= PAYMENT.length ? "is-refund" : ""}>
                <td className="sd-ledger__txn">{entry.txn}</td>
                <td>{entry.account}</td>
                <td className="is-num">{money(entry.debit)}</td>
                <td className="is-num">{money(entry.credit)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2}>
                Totals{" "}
                {totalDebit === totalCredit && <span className="sd-ink--mint">✓ balanced</span>}
              </td>
              <td className="is-num">{money(totalDebit)}</td>
              <td className="is-num">{money(totalCredit)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="sd-visual__footrow">
        <VisualButton primary={!refunded} onClick={() => setRefunded(!refunded)}>
          {refunded ? "Undo refund" : "Post a refund"}
        </VisualButton>
        <p className="sd-visual__note">
          Balances (derived from entries):{" "}
          {balances.map((balance) => (
            <span key={balance.account} className="sd-ledger__balance">
              {balance.account}{" "}
              <b>{balance.balance >= 0 ? `$${balance.balance}` : `−$${-balance.balance}`}</b>
            </span>
          ))}
        </p>
      </div>
    </VisualFrame>
  );
}
