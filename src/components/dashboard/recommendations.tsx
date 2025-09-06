"use client";

import { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";
import type {
  CropRecommendationInput,
  CropRecommendationOutput,
} from "@/ai/flows/generate-crop-recommendations";
import { getRecommendations } from "@/app/dashboard/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const mockInput: CropRecommendationInput = {
  realTimeSensorData: "Temperature: 28°C, Humidity: 82%, Soil Moisture: 45%",
  historicalSensorReadings:
    "Avg Temp: 26°C, Avg Humidity: 78%, Avg Moisture: 50%",
  weatherForecast: "Cloudy, 40% chance of rain, Highs of 29°C",
  cropType: "Tomatoes",
  fieldConditions: "Some leaves showing signs of yellowing.",
};

export function Recommendations() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] =
    useState<CropRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = () => {
    startTransition(async () => {
      setError(null);
      const result = await getRecommendations(mockInput);
      if ("error" in result) {
        setError(result.error);
        setRecommendations(null);
      } else {
        setRecommendations(result);
      }
    });
  };

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-accent" />
          <span>AI Recommendations</span>
        </CardTitle>
        <CardDescription>
          Generate irrigation and pesticide suggestions based on current data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {recommendations ? (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Suggestions</h3>
              <div className="space-y-1">
                <h4 className="font-medium">Irrigation</h4>
                <p className="text-muted-foreground text-sm">
                  {recommendations.irrigationSuggestion}
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="font-medium">Pesticide</h4>
                <p className="text-muted-foreground text-sm">
                  {recommendations.pesticideSuggestion}
                </p>
              </div>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg space-y-2 border">
              <h4 className="font-semibold">Justification</h4>
              <p className="text-sm text-muted-foreground">
                {recommendations.justification}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <p>Click the button to generate new recommendations.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerate} disabled={isPending}>
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {recommendations ? 'Regenerate' : 'Generate'} Recommendations
        </Button>
      </CardFooter>
    </Card>
  );
}
