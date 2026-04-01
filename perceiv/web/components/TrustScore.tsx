import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Verdict } from "@/lib/types";

type Props = {
  trustScore: number;
  verdict: Verdict;
  oneLineReason: string;
};

const scoreColor = (score: number) => {
  if (score < 35) return "text-rose-500";
  if (score < 70) return "text-amber-500";
  return "text-emerald-500";
};

export function TrustScore({ trustScore, verdict, oneLineReason }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Trust Score</CardTitle>
        <Badge>{verdict}</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-3">
          <span className={`text-5xl font-bold ${scoreColor(trustScore)}`}>{trustScore}</span>
          <span className="mb-1 text-muted-foreground">/ 100</span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{oneLineReason}</p>
      </CardContent>
    </Card>
  );
}
