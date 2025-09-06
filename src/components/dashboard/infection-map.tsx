"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

const infectedPlants = [
  {
    id: "P001",
    severity: "high",
    recommendedSpray: "5ml",
    position: { top: "20%", left: "30%" },
  },
  {
    id: "P002",
    severity: "low",
    recommendedSpray: "2ml",
    position: { top: "45%", left: "50%" },
  },
  {
    id: "P003",
    severity: "medium",
    recommendedSpray: "3ml",
    position: { top: "70%", left: "65%" },
  },
  {
    id: "P004",
    severity: "low",
    recommendedSpray: "2ml",
    position: { top: "60%", left: "15%" },
  },
];

const severityColors = {
  low: "bg-green-500",
  medium: "bg-yellow-500",
  high: "bg-red-500",
};

export function InfectionMap() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          <span>Infected Plant Locations</span>
        </CardTitle>
        <CardDescription>
          Live map of detected infections in the field.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border">
          <Image
            src="https://picsum.photos/seed/map/1200/675"
            alt="Field map"
            fill
            className="object-cover"
            data-ai-hint="map satellite"
          />
          {infectedPlants.map((plant) => (
            <Popover key={plant.id}>
              <PopoverTrigger asChild>
                <button
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={plant.position}
                >
                  <span
                    className={`block h-4 w-4 rounded-full ${
                      severityColors[plant.severity as keyof typeof severityColors]
                    } ring-2 ring-white animate-pulse`}
                  />
                  <span className="sr-only">Infection at {plant.id}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-60">
                <div className="space-y-2">
                  <h4 className="font-semibold">Plant ID: {plant.id}</h4>
                  <div className="flex items-center gap-2">
                    <span>Severity:</span>
                    <Badge
                      variant={
                        plant.severity === "high"
                          ? "destructive"
                          : plant.severity === 'medium' ? 'default' : 'secondary'
                      }
                      className={plant.severity === 'medium' ? 'bg-accent text-accent-foreground' : ''}
                    >
                      {plant.severity}
                    </Badge>
                  </div>
                  <p className="text-sm">
                    Recommended Spray:{" "}
                    <span className="font-medium">
                      {plant.recommendedSpray}
                    </span>
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm mt-4">
            <span className="font-semibold">Legend:</span>
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full bg-green-500"></div>Low</div>
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full bg-yellow-500"></div>Medium</div>
            <div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full bg-red-500"></div>High</div>
        </div>
      </CardContent>
    </Card>
  );
}
