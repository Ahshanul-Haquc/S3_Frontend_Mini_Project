import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getErrorMessage } from '@/lib/errors';
import type { Registration } from '@/lib/types';
import { closeModal } from '@/store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useDeleteRegistrationMutation } from '@/store/api/eventApi';

export function DeleteRegistrationDialog({ registrations }: { registrations: Registration[] }) {
  const dispatch = useAppDispatch();
  const modal = useAppSelector((state) => state.ui.modal);
  const selectedId = useAppSelector((state) => state.ui.selectedId);
  const [deleteRegistration, { isLoading }] = useDeleteRegistrationMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const target = registrations.find((item) => item.id === selectedId) ?? null;
  const open = modal === 'delete' && target !== null;

  const handleClose = () => {
    setErrorMessage(null);
    dispatch(closeModal());
  };

  const handleDelete = async () => {
    if (!target) {
      return;
    }
    setErrorMessage(null);
    try {
      await deleteRegistration(target.id).unwrap();
      handleClose();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete registration?</DialogTitle>
          <DialogDescription>
            This will permanently remove <strong>{target?.name}</strong> ({target?.studentId}). This cannot
            be undone.
          </DialogDescription>
        </DialogHeader>

        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
            {isLoading ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
