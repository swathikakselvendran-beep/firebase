import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockUser } from "@/lib/mock-data";
import { Sparkles, Coins, HeartHandshake } from "lucide-react";

const statItems = [
  {
    icon: Sparkles,
    label: "XP",
    value: mockUser.xp,
    color: "text-yellow-500",
  },
  {
    icon: Coins,
    label: "Coins",
    value: mockUser.totalCoins,
    color: "text-amber-500",
  },
  {
    icon: HeartHandshake,
    label: "Actions",
    value: mockUser.positiveActionsCount,
    color: "text-rose-500",
  },
];

export function UserStats() {
  return (
    <Card className="shadow-md transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
        <CardDescription>Keep up the great work!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {statItems.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`rounded-full bg-muted p-2 ${item.color}`}>
                <item.icon className="h-5 w-5" />
              </div>
              <span className="font-medium text-sm text-muted-foreground">{item.label}</span>
            </div>
            <span className="font-bold text-lg">{item.value.toLocaleString()}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
