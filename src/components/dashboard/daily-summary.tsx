
"use client";

import { useEffect, useState } from "react";
import { summarizeFieldConditions } from "@/ai/flows/summarize-field-conditions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FileText, Loader2, TriangleAlert } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function DailySummary() {
  const [summary, setSummary] = useState<{ summary: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const fieldData = {
          temperature: 28,
          humidity: 82,
          infectionProbability: 0.65,
          weatherConditions: "Cloudy with a chance of rain",
        };
        const result = await summarizeFieldConditions(fieldData);
        setSummary(result);
      } catch (e: any) {
        console.error(e);
        setError(e.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          <span>Daily Field Summary</span>
        </CardTitle>
        <CardDescription>
          AI-generated analysis of current conditions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <TriangleAlert className="h-4 w-4" />
            <AlertTitle>Error Generating Summary</AlertTitle>
            <AlertDescription>
              <p>Could not generate the daily summary. Please ensure your Gemini API key is set correctly in the <code>.env</code> file.</p>
              <p className="text-xs mt-2 font-mono">{error}</p>
            </AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm">{summary?.summary}</p>
        )}
      </CardContent>
    </Card>
  );
}
