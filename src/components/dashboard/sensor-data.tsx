
"use client";

import React from "react";
import {
  Line,
  LineChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Thermometer, Droplets } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const tempData = [
  { time: "12am", value: 22 },
  { time: "3am", value: 21 },
  { time: "6am", value: 21 },
  { time: "9am", value: 24 },
  { time: "12pm", value: 28 },
  { time: "3pm", value: 30 },
  { time: "6pm", value: 27 },
  { time: "9pm", value: 24 },
];

const humidityData = [
  { time: "12am", value: 88 },
  { time: "3am", value: 90 },
  { time: "6am", value: 92 },
  { time: "9am", value: 85 },
  { time: "12pm", value: 70 },
  { time: "3pm", value: 65 },
  { time: "6pm", value: 75 },
  { time: "9pm", value: 82 },
];

const chartConfig = {
  temperature: {
    label: "Temperature",
    color: "hsl(var(--chart-1))",
  },
  humidity: {
    label: "Humidity",
    color: "hsl(var(--chart-2))",
  },
};

export function SensorData() {
  const [lastUpdated, setLastUpdated] = React.useState<string | null>(null);

  React.useEffect(() => {
    const updateTime = () => {
      setLastUpdated(new Date().toLocaleTimeString());
    };
    updateTime(); // Set time immediately on client mount
    const timer = setInterval(updateTime, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Thermometer className="h-5 w-5 text-red-500" />
            <span>Temperature</span>
          </CardTitle>
          <CardDescription>
            {lastUpdated ? `Last updated: ${lastUpdated}` : "Updating..."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-48 w-full flex items-center justify-center">
            <ChartContainer config={chartConfig} className="w-full h-full">
                <RadialBarChart
                  innerRadius="80%"
                  outerRadius="100%"
                  data={[{ value: 28, fill: 'var(--color-temperature)' }]}
                  startAngle={180}
                  endAngle={0}
                  barSize={20}
                >
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={10}
                  />
                  <Tooltip content={<ChartTooltipContent hideLabel />} />
                </RadialBarChart>
            </ChartContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-bold">28°C</span>
              <span className="text-muted-foreground">Good</span>
            </div>
          </div>
          <div className="h-24 -ml-4 mt-4">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <LineChart data={tempData} margin={{ left: 12, right: 12 }}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip content={<ChartTooltipContent hideLabel />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  strokeWidth={2}
                  stroke="var(--color-temperature)"
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-blue-500" />
            <span>Humidity</span>
          </CardTitle>
           <CardDescription>
            {lastUpdated ? `Last updated: ${lastUpdated}` : "Updating..."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-48 w-full flex items-center justify-center">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <RadialBarChart
                innerRadius="80%"
                outerRadius="100%"
                data={[{ value: 82, fill: 'var(--color-humidity)' }]}
                startAngle={180}
                endAngle={0}
                barSize={20}
              >
                <RadialBar
                  background
                  dataKey="value"
                  cornerRadius={10}
                />
                <Tooltip content={<ChartTooltipContent hideLabel />} />
              </RadialBarChart>
            </ChartContainer>
             <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-bold">82%</span>
              <span className="text-muted-foreground">High</span>
            </div>
          </div>
          <div className="h-24 -ml-4 mt-4">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <LineChart data={humidityData} margin={{ left: 12, right: 12 }}>
                 <XAxis dataKey="time" axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip content={<ChartTooltipContent hideLabel />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  strokeWidth={2}
                  stroke="var(--color-humidity)"
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
