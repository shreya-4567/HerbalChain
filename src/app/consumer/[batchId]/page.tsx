import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { ProvenanceSummary } from "@/components/ProvenanceSummary";
import { batches } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Calendar,
  Thermometer,
  TestTube2,
  Dna,
  User,
  MapPin,
  Weight,
  Factory,
  CheckCircle,
  XCircle,
  FileText,
  Package,
} from "lucide-react";

export function generateStaticParams() {
  return batches.map((batch) => ({
    batchId: batch.id,
  }));
}

export default function ConsumerPage({
  params,
}: {
  params: { batchId: string };
}) {
  const batch = batches.find((b) => b.id === params.batchId);
  if (!batch) {
    notFound();
  }
  
  const herbImage = PlaceHolderImages.find(p => p.imageUrl === batch.collectionEvent.photoUrl);
  const certImage = PlaceHolderImages.find(p => p.imageUrl === batch.qualityTest.certificateUrl);
  const qrImage = PlaceHolderImages.find(p => p.id === 'qr-code');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="space-y-2">
        <Badge variant="secondary">{batch.id}</Badge>
        <h1 className="text-4xl font-headline font-bold tracking-tight">
          Provenance Report for {batch.species}
        </h1>
        <p className="text-xl text-muted-foreground">
          Follow the complete journey of your herb, from farm to you.
        </p>
      </header>
      
      <ProvenanceSummary batchId={batch.id} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Collection */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin />Collection Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User /> Collected by {batch.collectionEvent.collectorName}
             </div>
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar /> On {new Date(batch.collectionEvent.timestamp).toLocaleDateString()}
             </div>
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Weight /> Quantity: {batch.collectionEvent.quantity} kg
             </div>
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin /> Location: {batch.collectionEvent.gpsCoords}
             </div>
            <MapPlaceholder />
          </CardContent>
        </Card>
        
        {herbImage && (
            <Card className="overflow-hidden">
                <Image src={herbImage.imageUrl} alt={herbImage.description} width={400} height={300} className="w-full h-auto object-cover" data-ai-hint={herbImage.imageHint}/>
                <CardHeader>
                    <CardTitle>Collected Herb</CardTitle>
                    <CardDescription>{herbImage.description}</CardDescription>
                </CardHeader>
            </Card>
        )}

        {/* Quality Test */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TestTube2 />Quality Assurance</CardTitle>
            <CardDescription>Lab results from {batch.qualityTest.labName}</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-2"><Thermometer />Moisture: {batch.qualityTest.moisture}%</div>
            <div className="flex items-center gap-2">
                {batch.qualityTest.pesticidePassed ? <CheckCircle className="text-primary"/> : <XCircle className="text-destructive"/>}
                Pesticide: {batch.qualityTest.pesticide} ppm
            </div>
             <div className="flex items-center gap-2">
                {batch.qualityTest.dnaCheckPassed ? <CheckCircle className="text-primary"/> : <XCircle className="text-destructive"/>}
                DNA Check: {batch.qualityTest.dnaCheckPassed ? "Passed" : "Failed"}
            </div>
            {certImage && (
                 <Button variant="outline" asChild>
                    <Link href={certImage.imageUrl} target="_blank"><FileText className="mr-2"/>View Certificate</Link>
                </Button>
            )}
          </CardContent>
        </Card>

        {/* Processing */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Factory />Processing Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {batch.processingSteps.map((step, index) => (
              <div key={step.id}>
                <div className="flex items-start gap-4">
                   <Badge variant="secondary" className="mt-1">{step.stepType}</Badge>
                   <div className="flex-1">
                        <p className="font-medium">{step.notes}</p>
                        <p className="text-sm text-muted-foreground">{new Date(step.timestamp).toLocaleString()}</p>
                   </div>
                </div>
                {index < batch.processingSteps.length - 1 && <Separator className="my-4"/>}
              </div>
            ))}
          </CardContent>
        </Card>
        
        {/* Final Product */}
        <Card className="md:col-span-3">
             <CardHeader>
                <CardTitle className="flex items-center gap-2"><Package />Final Product</CardTitle>
             </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-8">
               {qrImage && (
                <div className="text-center">
                    <Image src={qrImage.imageUrl} alt={qrImage.description} width={150} height={150} data-ai-hint={qrImage.imageHint} className="rounded-lg shadow-md" />
                    <p className="text-sm text-muted-foreground mt-2">Unique Batch QR Code</p>
                </div>
               )}
               <div className="space-y-4">
                 <p>This product has passed all quality checks and is ready for consumption. Scan the QR code on the packaging to view this report anytime.</p>
                 <div className="flex gap-4">
                    {batch.sustainabilityCertificateUrl && (
                        <Button variant="ghost" asChild>
                            <Link href={batch.sustainabilityCertificateUrl} target="_blank">Sustainability Certificate</Link>
                        </Button>
                    )}
                    {batch.fairTradeCertificateUrl && (
                        <Button variant="ghost" asChild>
                            <Link href={batch.fairTradeCertificateUrl} target="_blank">Fair-Trade Certificate</Link>
                        </Button>
                    )}
                 </div>
               </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
