import { CheckCircle2, CircleDashed } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getIntegrationStatus } from "@/lib/env";

export function IntegrationStatusList() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {getIntegrationStatus().map((item) => (
        <div
          key={item.name}
          className="flex items-start gap-3 rounded-lg border bg-white p-4 shadow-sm"
        >
          {item.ready ? (
            <CheckCircle2 className="mt-0.5 size-4 text-emerald-600" />
          ) : (
            <CircleDashed className="mt-0.5 size-4 text-amber-600" />
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">{item.name}</p>
              <Badge variant={item.ready ? "success" : "warning"}>
                {item.ready ? "Ready" : "Demo"}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
