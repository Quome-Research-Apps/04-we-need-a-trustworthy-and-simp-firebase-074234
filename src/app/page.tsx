"use client";

import { useState } from "react";
import type { Medication } from "@/types/medication";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Logo } from "@/components/logo";
import { MedicationList } from "@/components/medication/medication-list";
import { EmptyState } from "@/components/medication/empty-state";
import { MedicationForm } from "@/components/medication/medication-form";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [medications, setMedications] = useLocalStorage<Medication[]>("medications", []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [medicationToEdit, setMedicationToEdit] = useState<Medication | null>(null);
  const { toast } = useToast();

  const handleSaveMedication = (medication: Medication) => {
    const isEditing = medications.some((m) => m.id === medication.id);
    if (isEditing) {
      setMedications(meds => meds.map(m => m.id === medication.id ? medication : m));
      toast({ title: "Medication Updated", description: `${medication.name} has been updated.` });
    } else {
      setMedications(meds => [...meds, medication]);
      toast({ title: "Medication Added", description: `${medication.name} has been added to your list.` });
    }
    setIsFormOpen(false);
  };

  const handleDeleteMedication = (id: string) => {
    const medToDelete = medications.find(m => m.id === id);
    setMedications(meds => meds.filter(m => m.id !== id));
    if (medToDelete) {
      toast({ title: "Medication Deleted", description: `${medToDelete.name} has been removed.`, variant: "destructive" });
    }
  };
  
  const openAddForm = () => {
    setMedicationToEdit(null);
    setIsFormOpen(true);
  };

  const openEditForm = (medication: Medication) => {
    setMedicationToEdit(medication);
    setIsFormOpen(true);
  };

  return (
    <>
      <div className="min-h-screen w-full">
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              <Logo />
              <Button onClick={openAddForm}>
                <Plus className="mr-2 h-4 w-4" />
                Add Medication
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto">
            {medications.length > 0 ? (
              <MedicationList
                medications={medications}
                onEdit={openEditForm}
                onDelete={handleDeleteMedication}
              />
            ) : (
              <EmptyState onAdd={openAddForm} />
            )}
          </div>
        </main>
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <MedicationForm
            key={medicationToEdit?.id || 'new'}
            medicationToEdit={medicationToEdit}
            onSave={handleSaveMedication}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
