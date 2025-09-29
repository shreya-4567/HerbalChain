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
import { useToast } from "@/hooks/use-toast";
import { submitCollection } from "@/app/actions";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : "Submit to Blockchain"}
    </Button>
  );
}

export default function CollectorPage() {
  const { toast } = useToast();
  const initialState = { message: "", errors: {} };
  const [state, dispatch] = useActionState(submitCollection, initialState);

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
        <h1 className="text-3xl font-headline font-bold tracking-tight">Collector Input</h1>
        <p className="text-muted-foreground">
          Record new herb collections to add them to the traceability chain.
        </p>
      </header>
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle>New Collection Event</CardTitle>
            <CardDescription>
              Fill in the details of the collected herbs. All fields are required.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="species">Herb Species</Label>
              <Input
                id="species"
                name="species"
                placeholder="e.g., Ashwagandha"
                required
              />
               {state.errors?.species && <p className="text-sm text-destructive">{state.errors.species[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity (kg)</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                placeholder="50"
                required
              />
               {state.errors?.quantity && <p className="text-sm text-destructive">{state.errors.quantity[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="gps">GPS Coordinates</Label>
              <Input
                id="gps"
                name="gps"
                placeholder="e.g., 28.4595° N, 77.0266° E"
                required
              />
               {state.errors?.gps && <p className="text-sm text-destructive">{state.errors.gps[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo">Upload Photo</Label>
              <Input id="photo" name="photo" type="file" />
              <p className="text-xs text-muted-foreground">Simulated photo upload.</p>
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
