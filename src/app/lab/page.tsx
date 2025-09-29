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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { submitLabResult } from "@/app/actions";
import { batches } from "@/lib/data";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : "Add to Blockchain"}
    </Button>
  );
}

export default function LabPage() {
  const { toast } = useToast();
  const initialState = { message: "", errors: {} };
  const [state, dispatch] = useActionState(submitLabResult, initialState);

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
        <h1 className="text-3xl font-headline font-bold tracking-tight">Lab Analysis</h1>
        <p className="text-muted-foreground">
          Upload quality assurance and test results for a herb batch.
        </p>
      </header>
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle>New Quality Report</CardTitle>
            <CardDescription>
              Select a batch and enter its lab analysis data.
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="moisture">Moisture %</Label>
                <Input id="moisture" name="moisture" type="number" step="0.1" placeholder="10.5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pesticide">Pesticide (ppm)</Label>
                <Input id="pesticide" name="pesticide" type="number" step="0.01" placeholder="0.02" />
              </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="dna_check">DNA Check</Label>
                <Select name="dna_check" required>
                    <SelectTrigger id="dna_check">
                        <SelectValue placeholder="Select result" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="passed">Passed</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="certificate">Upload Certificate</Label>
              <Input id="certificate" name="certificate" type="file" />
              <p className="text-xs text-muted-foreground">Simulated certificate upload (PDF/image).</p>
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
