"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitProcessingStep } from "@/app/actions";
import { batches } from "@/lib/data";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : "Update Blockchain"}
    </Button>
  );
}

export default function ProcessingPage() {
  const { toast } = useToast();
  const initialState = { message: "", errors: {} };
  const [state, dispatch] = useActionState(submitProcessingStep, initialState);
  
  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Success",
        description: state.message,
      });
    } else if (state.message && state.errors) {
       toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <header className="space-y-2 mb-8 text-center">
        <h1 className="text-3xl font-headline font-bold tracking-tight">Processing Facility</h1>
        <p className="text-muted-foreground">
          Log the steps taken to process raw herbs into a finished state.
        </p>
      </header>
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle>New Processing Step</CardTitle>
            <CardDescription>
              Select a batch and describe the processing step applied.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="batchId">Batch ID</Label>
              <Select name="batchId" required>
                <SelectTrigger id="batchId">
                  <SelectValue placeholder="Select a batch" />
                </SelectTrigger>
                <SelectContent>
                  {batches.map((batch) => (
                    <SelectItem key={batch.id} value={batch.id}>
                      {batch.id} ({batch.species})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {state.errors?.batchId && <p className="text-sm text-destructive">{state.errors.batchId[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="stepType">Step Type</Label>
              <Select name="stepType" required>
                <SelectTrigger id="stepType">
                  <SelectValue placeholder="Select a processing step" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Drying">Drying</SelectItem>
                  <SelectItem value="Grinding">Grinding</SelectItem>
                  <SelectItem value="Storage">Storage</SelectItem>
                </SelectContent>
              </Select>
               {state.errors?.stepType && <p className="text-sm text-destructive">{state.errors.stepType[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Batch Notes</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="e.g., Cryogenic grinding to preserve volatile compounds."
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
