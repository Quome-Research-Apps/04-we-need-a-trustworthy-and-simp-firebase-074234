import type { Medication } from "@/types/medication";
import { MedicationCard } from "./medication-card";

type MedicationListProps = {
  medications: Medication[];
  onEdit: (medication: Medication) => void;
  onDelete: (id: string) => void;
};

export function MedicationList({ medications, onEdit, onDelete }: MedicationListProps) {
  return (
    <div className="space-y-4">
      {medications.map((med) => (
        <MedicationCard
          key={med.id}
          medication={med}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
