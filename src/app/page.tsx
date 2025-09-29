import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { batches } from "@/lib/data";
import { QrCode, Sprout } from "lucide-react";

export default function ManufacturerDashboard() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-headline font-bold tracking-tight">Manufacturer Dashboard</h1>
        <p className="text-muted-foreground">
          Oversee all herb batches, from raw material to finished product.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>All Batches</CardTitle>
          <CardDescription>
            A complete overview of every batch in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Species</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="font-medium">{batch.id}</TableCell>
                  <TableCell>{batch.species}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        batch.status === "Consumer-Ready"
                          ? "default"
                          : "secondary"
                      }
                      className={
                        batch.status === "Failed QA" ? "bg-destructive text-destructive-foreground" : ""
                      }
                    >
                      {batch.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/consumer/${batch.id}`}>
                        <Sprout />
                        View Provenance
                      </Link>
                    </Button>
                    {batch.status === "Consumer-Ready" && batch.qrCodeUrl && (
                      <Button variant="secondary" size="sm" asChild>
                        <Link href={batch.qrCodeUrl} target="_blank">
                          <QrCode />
                          Show QR
                        </Link>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
