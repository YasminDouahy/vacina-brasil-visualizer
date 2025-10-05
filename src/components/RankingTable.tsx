import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RankingUf } from "@/types";

interface RankingTableProps {
  data: RankingUf[] | null;
  loading: boolean;
  error: string | null;
}

export function RankingTable({ data, loading, error }: RankingTableProps) {
  if (loading) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Ranking de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="h-12 bg-muted animate-pulse rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Ranking de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-32 flex items-center justify-center">
            <p className="text-muted-foreground">Erro ao carregar dados: {error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Ranking de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-32 flex items-center justify-center">
            <p className="text-muted-foreground">Sem dados para este recorte</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-foreground">Ranking de Estados</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">#</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Distribuídas</TableHead>
              <TableHead className="text-right">Aplicadas</TableHead>
              <TableHead className="text-right">Eficiência</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.slice(0, 10).map((state, idx) => (
              <TableRow key={state.uf}>
                <TableCell className="font-medium">{idx + 1}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{state.nome}</div>
                    <div className="text-xs text-muted-foreground">{state.uf}</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {(state.distribuídas / 1000000).toFixed(1)}M
                </TableCell>
                <TableCell className="text-right">
                  {(state.aplicadas / 1000000).toFixed(1)}M
                </TableCell>
                <TableCell className="text-right">
                  <span className="font-semibold text-secondary">
                    {state.eficiência.toFixed(1)}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

