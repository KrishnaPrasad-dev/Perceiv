import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SourceResponse } from "@/lib/types";

type Props = {
  source: SourceResponse;
};

export function SourcePanel({ source }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Source Intelligence</CardTitle>
        <Badge>{source.trustVerdict}</Badge>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm text-muted-foreground">
        <p>Credibility: {source.credibilityScore}/100</p>
        <p>Domain Age: {source.domainAge}</p>
        <p>Owner Transparency: {source.ownerTransparency}</p>
        <p>Bias: {source.knownBias}</p>
        <p>Verified Outlet: {source.isVerifiedOutlet ? "Yes" : "No"}</p>
        <p>Past Violations: {source.pastViolations}</p>
        <p className="pt-2 text-foreground">{source.summary}</p>
      </CardContent>
    </Card>
  );
}
