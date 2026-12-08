import { describe, expect, it } from 'vitest';
import { creditNoteCreateBlocker } from './creditNoteCreateBlocker.ts';

describe('creditNoteCreateBlocker (issue 1582)', () => {
  const ready = { hasLedger: true, hasInvoice: true, hasAmount: true, creditNoteType: 'return' as const };

  it('asks for the customer or supplier first', () => {
    expect(creditNoteCreateBlocker({ ...ready, hasLedger: false })).toEqual({
      message: 'Pick who this credit note is for.',
      targetId: 'credit-note-ledger',
    });
  });

  it('asks for a bill before an amount', () => {
    expect(creditNoteCreateBlocker({ ...ready, hasInvoice: false, hasAmount: false })).toEqual({
      message: 'Pick the bill the goods came from.',
      targetId: 'credit-note-first-invoice',
    });
  });

  it('asks for a return quantity when the selected bill has no amount', () => {
    expect(creditNoteCreateBlocker({ ...ready, hasAmount: false })).toEqual({
      message: 'Enter how many items are coming back.',
      targetId: 'credit-line-input-0',
    });
  });

  it('asks for a discount amount for discount notes', () => {
    expect(creditNoteCreateBlocker({ ...ready, hasAmount: false, creditNoteType: 'discount' })).toEqual({
      message: 'Enter how much discount to give.',
      targetId: 'credit-line-input-0',
    });
  });

  it('returns no blocker once all required steps are complete', () => {
    expect(creditNoteCreateBlocker(ready)).toBeNull();
  });
});
