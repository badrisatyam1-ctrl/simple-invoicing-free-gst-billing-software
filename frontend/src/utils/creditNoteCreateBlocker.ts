export type CreditNoteCreateBlocker = {
  message: string;
  targetId: string;
};

/** The first required step to complete before a credit note can be created. */
export function creditNoteCreateBlocker({
  hasLedger,
  hasInvoice,
  hasAmount,
  creditNoteType,
}: {
  hasLedger: boolean;
  hasInvoice: boolean;
  hasAmount: boolean;
  creditNoteType: 'return' | 'discount';
}): CreditNoteCreateBlocker | null {
  if (!hasLedger) {
    return { message: 'Pick who this credit note is for.', targetId: 'credit-note-ledger' };
  }
  if (!hasInvoice) {
    return { message: 'Pick the bill the goods came from.', targetId: 'credit-note-first-invoice' };
  }
  if (!hasAmount) {
    return creditNoteType === 'discount'
      ? { message: 'Enter how much discount to give.', targetId: 'credit-line-input-0' }
      : { message: 'Enter how many items are coming back.', targetId: 'credit-line-input-0' };
  }
  return null;
}
