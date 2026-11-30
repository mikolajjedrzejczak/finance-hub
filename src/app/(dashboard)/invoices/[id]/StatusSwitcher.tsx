'use client';

import { updateInvoiceStatusAction } from '@/app/actions/invoice.actions';
import { StatusSelect } from '@/components/ui/StatusSelect';
import { useOptimistic, useState, useTransition } from 'react';

export function StatusSwitcher({
  invoiceId,
  currentStatus,
  showLabel = true,
}: {
  invoiceId: string;
  currentStatus: string;
  showLabel?: boolean;
}) {
  const [status, setStatus] = useOptimistic(currentStatus);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (newStatus: string) => {
    setError(undefined);
    startTransition(async () => {
      setStatus(newStatus);
      try {
        const result = await updateInvoiceStatusAction(invoiceId, newStatus);
        if (result.error) setError(result.error);
      } catch {
        setError('Nie udało się potwierdzić zapisu statusu. Odśwież stronę i sprawdź status faktury.');
      }
    });
  };

  return (
    <div className="flex items-center gap-2">
      {showLabel && (
        <span className="text-sm font-medium text-gray-500">Status:</span>
      )}
      <StatusSelect
        value={status}
        onChange={handleStatusChange}
        disabled={isPending}
      />
      {error && <span role="alert" className="text-sm text-red-700">{error}</span>}
    </div>
  );
}
