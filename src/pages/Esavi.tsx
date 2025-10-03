import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilterBar } from "@/components/FilterBar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { generateEsaviData } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";

export default function Esavi() {
  const [esaviData] = useState(generateEsaviData());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Eventos Adversos (ESAVI)</h1>
        <p className="text-muted-foreground">
          Análise de eventos adversos pós-vacinação
        </p>
      </div>

      <FilterBar />

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Eventos Adversos por Tipo</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={esaviData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="tipo" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Bar dataKey="total" fill="hsl(var(--accent))" name="Total de Eventos" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Detalhamento por Gravidade</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo de Evento</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Leves</TableHead>
                <TableHead className="text-right">Graves</TableHead>
                <TableHead className="text-right">% Graves</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {esaviData.map((item) => {
                const percentGraves = ((item.graves / item.total) * 100).toFixed(1);
                return (
                  <TableRow key={item.tipo}>
                    <TableCell className="font-medium">{item.tipo}</TableCell>
                    <TableCell className="text-right">
                      {item.total.toLocaleString('pt-BR')}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-muted-foreground">
                        {item.leves.toLocaleString('pt-BR')}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-destructive font-medium">
                        {item.graves.toLocaleString('pt-BR')}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={parseFloat(percentGraves) > 10 ? "destructive" : "secondary"}
                      >
                        {percentGraves}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
