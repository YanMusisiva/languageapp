import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle, BrainCircuit, Flame } from "lucide-react";

const stats = [
  {
    title: "Courses Completed",
    value: "2",
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
  },
  {
    title: "Words Learned",
    value: "1,204",
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
  },
  {
    title: "Day Streak",
    value: "14",
    icon: <Flame className="w-8 h-8 text-primary" />,
  },
];

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
