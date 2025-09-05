"use client";

import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { suggestMedicationNames } from "@/ai/flows/medication-name-suggestion";
import { useToast } from "@/hooks/use-toast";
import type { Medication } from "@/types/medication";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Medication name must be at least 2 characters." }),
  dosage: z.string().min(1, { message: "Please enter the dosage." }),
  frequency: z.string().min(1, { message: "Please select a frequency." }),
});

type MedicationFormValues = z.infer<typeof formSchema>;

const FREQUENCY_OPTIONS = [
  "Once daily",
  "Twice daily",
  "Three times daily",
  "Four times daily",
  "Every other day",
  "Once a week",
  "As needed",
];

type MedicationFormProps = {
  medicationToEdit?: Medication | null;
  onSave: (medication: Medication) => void;
};

export function MedicationForm({ medicationToEdit, onSave }: MedicationFormProps) {
  const { toast } = useToast();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const defaultValues = useMemo(() => ({
    name: medicationToEdit?.name || "",
    dosage: medicationToEdit?.dosage || "",
    frequency: medicationToEdit?.frequency || "",
  }), [medicationToEdit]);

  const form = useForm<MedicationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });
  
  const partialName = form.watch('name');

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  useEffect(() => {
    if (partialName.length < 3) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoadingSuggestions(true);
      try {
        const result = await suggestMedicationNames({ partialName });
        setSuggestions(result.suggestions);
      } catch (error) {
        console.error("Failed to get suggestions:", error);
        toast({
          variant: "destructive",
          title: "AI Suggestion Error",
          description: "Could not fetch medication suggestions.",
        });
      } finally {
        setIsLoadingSuggestions(false);
      }
    }, 500); // Debounce for 500ms

    return () => clearTimeout(timer);
  }, [partialName, toast]);


  const onSubmit = (data: MedicationFormValues) => {
    const medicationData: Medication = {
      id: medicationToEdit?.id || crypto.randomUUID(),
      ...data,
    };
    onSave(medicationData);
  };
  
  return (
    <>
      <DialogHeader>
        <DialogTitle>{medicationToEdit ? "Edit Medication" : "Add New Medication"}</DialogTitle>
        <DialogDescription>
          Fill in the details below. Use the AI suggestions to help with spelling.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Medication Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Lisinopril" {...field} autoComplete="off" />
                </FormControl>
                 {isLoadingSuggestions && <div className="flex items-center text-sm text-muted-foreground pt-2"><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Thinking...</div>}
                {suggestions.length > 0 && !isLoadingSuggestions && (
                  <div className="p-2 border rounded-md bg-secondary/50 mt-2">
                    <p className="text-sm font-medium mb-2 text-muted-foreground">Suggestions:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((suggestion) => (
                        <Button
                          key={suggestion}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => form.setValue('name', suggestion, { shouldValidate: true })}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dosage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dosage</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 10mg tablet" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="frequency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Frequency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select how often to take" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {FREQUENCY_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Medication
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  );
}
