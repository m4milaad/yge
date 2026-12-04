'use client';
import {useState} from 'react';
import {deleteInvoice} from './save';

export default function DeleteInvoice({id, revision, title, reference}: {
  id: string; revision: number; title: string; reference: string;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function remove() {
    if (!window.confirm('Permanently delete “' + title + '” (' + reference + ')?')) return;
    setPending(true);
    try {
      if (!await deleteInvoice(id, revision)) setError('Invoice changed. Review it before deleting.');
    } catch { setError('Could not delete this invoice. Please retry.'); }
    finally { setPending(false); }
  }
  return <><button type="button" className="invoice-delete" disabled={pending} onClick={remove}>{pending ? 'Deleting…' : 'Delete'}</button>
    {error && <span role="alert">{error}</span>}</>;
}
