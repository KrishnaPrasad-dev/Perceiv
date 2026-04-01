import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  claims: Array<{
    claim: string;
    reason: string;
    severity: "high" | "medium" | "low";
  }>;
};

export function FlaggedClaims({ claims }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Flagged Claims</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {claims.length === 0 ? <p className="text-sm text-muted-foreground">No claims flagged.</p> : null}
        {claims.map((item, index) => (
          <div key={`${item.claim}-${index}`} className="rounded-lg border border-border/70 p-3">
            <div className="mb-1 flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{item.claim}</p>
              <Badge className="uppercase">{item.severity}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">{item.reason}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
