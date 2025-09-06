"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Bot, SprayCan } from "lucide-react";
import React from "react";

const completedRows = [0, 1, 2, 3, 7, 8];
const totalRows = 20;

export function BotStatus() {
  const [tankLevel, setTankLevel] = React.useState(75);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTankLevel((prev) => (prev > 5 ? prev - 1 : 100));
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          <span>Bot Status</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Position</p>
            <p className="font-semibold">Row 9</p>
          </div>
          <div>
            <p className="text-muted-foreground">Status</p>
            <p className="font-semibold text-primary flex items-center gap-1">
              <SprayCan className="h-4 w-4"/>
              Spraying
            </p>
          </div>
        </div>
        
        <div>
          <label className="text-sm font-medium" htmlFor="tank-level">Pesticide Tank Level</label>
          <div className="flex items-center gap-2 mt-2">
            <Progress id="tank-level" value={tankLevel} className="h-3" />
            <span className="text-sm font-bold w-12 text-right">{tankLevel}%</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Bot Path Visualization</p>
          <div className="grid grid-cols-10 gap-2">
            {Array.from({ length: totalRows }).map((_, index) => (
              <div
                key={index}
                className={`h-6 w-full rounded ${
                  completedRows.includes(index) ? "bg-primary" : "bg-muted"
                } ${index === 8 ? "animate-pulse ring-2 ring-accent ring-offset-2 ring-offset-card" : ""}`}
                title={`Row ${index + 1}`}
              />
            ))}
          </div>
           <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Start</span>
            <span>End</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
