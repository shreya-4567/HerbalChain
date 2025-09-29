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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { collections, tests } from "@/lib/data";
import { AlertCircle, CheckCircle, FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RegulatorPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-headline font-bold tracking-tight">Regulator Dashboard</h1>
        <p className="text-muted-foreground">
          Audit and verify the entire supply chain.
        </p>
      </header>

      <Tabs defaultValue="quality">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="quality">Quality &amp; Lab Tests</TabsTrigger>
          <TabsTrigger value="collection">Collection Events</TabsTrigger>
        </TabsList>
        <TabsContent value="quality">
          <Card>
            <CardHeader>
              <CardTitle>Lab Test Records</CardTitle>
              <CardDescription>
                Overview of all quality assurance test results. Failed tests are highlighted.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sample ID</TableHead>
                    <TableHead>Lab</TableHead>
                    <TableHead>Pesticide Result</TableHead>
                    <TableHead>DNA Check</TableHead>
                    <TableHead>Certificate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tests.map((test) => (
                    <TableRow key={test.id} className={!test.pesticidePassed ? "bg-destructive/10" : ""}>
                      <TableCell>{test.sampleId}</TableCell>
                      <TableCell>{test.labName}</TableCell>
                      <TableCell>
                        <Badge variant={test.pesticidePassed ? "secondary" : "destructive"}>
                          {test.pesticidePassed ? (
                            <CheckCircle className="mr-2 h-4 w-4" />
                          ) : (
                            <AlertCircle className="mr-2 h-4 w-4" />
                          )}
                          {test.pesticide} ppm
                        </Badge>
                      </TableCell>
                       <TableCell>
                        <Badge variant={test.dnaCheckPassed ? "secondary" : "destructive"}>
                           {test.dnaCheckPassed ? (
                            <CheckCircle className="mr-2 h-4 w-4" />
                          ) : (
                            <AlertCircle className="mr-2 h-4 w-4" />
                          )}
                          {test.dnaCheckPassed ? "Passed" : "Failed"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Button variant="ghost" size="sm" asChild>
                            <Link href={test.certificateUrl} target="_blank">
                                <FileText className="mr-2 h-4 w-4" />
                                View
                            </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="collection">
          <Card>
            <CardHeader>
              <CardTitle>Collection Event Records</CardTitle>
              <CardDescription>
                Browse all raw herb collection events submitted by farmers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event ID</TableHead>
                    <TableHead>Collector</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Quantity (kg)</TableHead>
                    <TableHead>Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {collections.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>{event.id}</TableCell>
                      <TableCell>{event.collectorName}</TableCell>
                      <TableCell>{event.species}</TableCell>
                      <TableCell>{event.quantity}</TableCell>
                      <TableCell>{event.gpsCoords}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
