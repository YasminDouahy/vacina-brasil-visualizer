import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilterBar } from "@/components/FilterBar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { generateStateData } from "@/lib/mockData";

export default function Estados() {
  const [stateData] = useState(generateStateData());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Estados & Municípios</h1>
        <p className="text-muted-foreground">
          Análise detalhada por unidade federativa e município
        </p>
      </div>

      <FilterBar />

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Ranking Completo de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">#</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">População</TableHead>
                <TableHead className="text-right">Distribuídas</TableHead>
                <TableHead className="text-right">Aplicadas</TableHead>
                <TableHead className="text-right">Eficiência</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stateData.map((state, idx) => (
                <TableRow key={state.uf} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium">{idx + 1}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{state.nome}</div>
                      <div className="text-xs text-muted-foreground">{state.uf}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {(state.populacao / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    {(state.distribuidas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    {(state.aplicadas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`font-semibold ${
                        state.eficiencia >= 85
                          ? "text-secondary"
                          : state.eficiencia >= 75
                          ? "text-warning"
                          : "text-destructive"
                      }`}
                    >
                      {state.eficiencia}%
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
