import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CATEGORIES, CATEGORY_FEE } from '@/lib/constants';
import { getErrorMessage } from '@/lib/errors';
import { formatTaka } from '@/lib/format';
import type { Category, Registration, RegistrationInput } from '@/lib/types';
import {
  useCreateRegistrationMutation,
  useUpdateRegistrationMutation,
} from '@/store/api/eventApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { closeModal } from '@/store/slices/uiSlice';

const today = (): string => new Date().toISOString().slice(0, 10);

const emptyForm = (): RegistrationInput => ({
  studentId: '',
  name: '',
  department: '',
  category: 'regular',
  paymentDate: today(),
});

const toForm = ({ studentId, name, department, category, paymentDate }: Registration): RegistrationInput => ({
  studentId,
  name,
  department,
  category,
  paymentDate,
});

const isCategory = (value: string): value is Category => CATEGORIES.some((item) => item === value);

export function RegistrationFormDialog({ registrations }: { registrations: Registration[] }) {
  const dispatch = useAppDispatch();
  const modal = useAppSelector((state) => state.ui.modal);
  const selectedId = useAppSelector((state) => state.ui.selectedId);

  const editing = modal === 'edit' ? registrations.find((item) => item.id === selectedId) ?? null : null;
  const open = modal === 'create' || (modal === 'edit' && editing !== null);

  const [form, setForm] = useState<RegistrationInput>(emptyForm);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [createRegistration, { isLoading: creating }] = useCreateRegistrationMutation();
  const [updateRegistration, { isLoading: updating }] = useUpdateRegistrationMutation();
  const isSaving = creating || updating;

  // Reset the form each time the dialog opens (or switches to another row).
  // We depend on editing?.id, not editing, so a background refetch does not wipe what you typed.
  const editingId = editing?.id;
  useEffect(() => {
    if (open) {
      setForm(editing ? toForm(editing) : emptyForm());
      setErrorMessage(null);
    }
  }, [open, editingId]);

  const updateField = <K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const body: RegistrationInput = {
      ...form,
      studentId: form.studentId.trim(),
      name: form.name.trim(),
      department: form.department.trim(),
    };

    try {
      if (editing) {
        await updateRegistration({ id: editing.id, body }).unwrap();
      } else {
        await createRegistration(body).unwrap();
      }
      dispatch(closeModal()); // the list refreshes by itself because of tag invalidation
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && dispatch(closeModal())}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editing ? 'Edit registration' : 'Add registration'}</DialogTitle>
          <DialogDescription>
            The payment amount is calculated by the server from the category.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="studentId">Student ID</Label>
            <Input
              id="studentId"
              value={form.studentId}
              onChange={(e) => updateField('studentId', e.target.value)}
              maxLength={20}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="studentName">Name</Label>
            <Input
              id="studentName"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              maxLength={100}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              value={form.department}
              onChange={(e) => updateField('department', e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => isCategory(e.target.value) && updateField('category', e.target.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="regular">Regular</option>
                <option value="VIP">VIP</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentDate">Payment date</Label>
              <Input
                id="paymentDate"
                type="date"
                value={form.paymentDate}
                onChange={(e) => updateField('paymentDate', e.target.value)}
                required
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Payment amount: <span className="font-semibold text-foreground">{formatTaka(CATEGORY_FEE[form.category])}</span>
          </p>

          {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => dispatch(closeModal())}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving…' : editing ? 'Save changes' : 'Add registration'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
