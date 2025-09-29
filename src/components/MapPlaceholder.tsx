import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "./ui/card";

export function MapPlaceholder() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map');

  if (!mapImage) {
    return <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">Map not available</div>;
  }

  return (
    <Card className="overflow-hidden">
      <div className="aspect-video relative">
        <Image
          src={mapImage.imageUrl}
          alt="Map placeholder"
          fill
          className="object-cover"
          data-ai-hint={mapImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <p className="text-white font-bold text-lg">Collection Area</p>
        </div>
      </div>
    </Card>
  );
}
