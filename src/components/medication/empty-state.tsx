import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

type EmptyStateProps = {
  onAdd: () => void;
};

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
      <svg
        className="mx-auto h-12 w-12 text-muted-foreground"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z"
        />
      </svg>
      <h3 className="mt-2 text-xl font-semibold text-foreground">No Medications</h3>
      <p className="mt-1 text-base text-muted-foreground">
        Get started by adding your first medication.
      </p>
      <div className="mt-6">
        <Button onClick={onAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Add Medication
        </Button>
      </div>
    </div>
  );
}
