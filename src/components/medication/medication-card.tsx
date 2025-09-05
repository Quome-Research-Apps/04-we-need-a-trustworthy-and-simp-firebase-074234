import type { Medication } from "@/types/medication";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Pencil, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

type MedicationCardProps = {
  medication: Medication;
  onEdit: (medication: Medication) => void;
  onDelete: (id: string) => void;
};

export function MedicationCard({ medication, onEdit, onDelete }: MedicationCardProps) {
  return (
    <Card className="w-full transition-all hover:shadow-md animate-in fade-in-0 zoom-in-95">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-3">
          <Pill className="h-6 w-6 text-primary" />
          {medication.name}
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => onEdit(medication)} aria-label={`Edit ${medication.name}`}>
            <Pencil className="h-5 w-5" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" aria-label={`Delete ${medication.name}`}>
                <Trash2 className="h-5 w-5" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete the medication "{medication.name}". This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(medication.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-base pt-2">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Dosage:</span> {medication.dosage}
          </p>
          <Badge variant="secondary" className="w-fit text-sm py-1 px-3">
            {medication.frequency}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
