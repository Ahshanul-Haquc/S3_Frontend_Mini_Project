import { Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatDate, formatTaka } from '@/lib/format';
import type { Registration } from '@/lib/types';
import { openDeleteModal, openEditModal, selectRow } from '@/store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

interface RegistrationTableProps {
  registrations: Registration[];
  canManage: boolean;
}

export function RegistrationTable({ registrations, canManage }: RegistrationTableProps) {
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector((state) => state.ui.selectedId); // Redux slice state
  const total = registrations.reduce((sum, item) => sum + item.paymentAmount, 0);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Student ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Payment</TableHead>
          <TableHead>Payment date</TableHead>
          {canManage && <TableHead className="text-right">Actions</TableHead>}
        </TableRow>
      </TableHeader>

      <TableBody>
        {registrations.length === 0 ? (
          <TableRow>
            <TableCell colSpan={canManage ? 7 : 6} className="h-24 text-center text-muted-foreground">
              No registrations found.
            </TableCell>
          </TableRow>
        ) : (
          registrations.map((item) => (
            <TableRow
              key={item.id}
              data-state={item.id === selectedId ? 'selected' : undefined}
              className="cursor-pointer"
              onClick={() => dispatch(selectRow(item.id === selectedId ? null : item.id))}
            >
              <TableCell className="font-medium">{item.studentId}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.department}</TableCell>
              <TableCell>
                <Badge variant={item.category === 'VIP' ? 'default' : 'secondary'}>{item.category}</Badge>
              </TableCell>
              <TableCell className="text-right">{formatTaka(item.paymentAmount)}</TableCell>
              <TableCell>{formatDate(item.paymentDate)}</TableCell>
              {canManage && (
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Edit ${item.name}`}
                      onClick={(event) => {
                        event.stopPropagation(); // do not also trigger the row click
                        dispatch(openEditModal(item.id));
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${item.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        dispatch(openDeleteModal(item.id));
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))
        )}
      </TableBody>

      {registrations.length > 0 && (
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4}>Total ({registrations.length} students)</TableCell>
            <TableCell className="text-right">{formatTaka(total)}</TableCell>
            <TableCell colSpan={canManage ? 2 : 1} />
          </TableRow>
        </TableFooter>
      )}
    </Table>
  );
}
