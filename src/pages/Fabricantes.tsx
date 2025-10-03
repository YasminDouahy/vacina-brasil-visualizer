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
  Legend,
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
import { generateFabricanteData } from "@/lib/mockData";

export default function Fabricantes() {
  const [fabricanteData] = useState(generateFabricanteData());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Análise por Fabricante</h1>
        <p className="text-muted-foreground">
          Comparativo de doses e eventos adversos por fabricante
        </p>
      </div>

      <FilterBar />

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Doses por Fabricante</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={fabricanteData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="nome" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <Bar dataKey="distribuidas" fill="hsl(var(--primary))" name="Distribuídas" />
              <Bar dataKey="aplicadas" fill="hsl(var(--secondary))" name="Aplicadas" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Eficiência e ESAVI por Fabricante</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fabricante</TableHead>
                <TableHead className="text-right">Distribuídas</TableHead>
                <TableHead className="text-right">Aplicadas</TableHead>
                <TableHead className="text-right">Eficiência</TableHead>
                <TableHead className="text-right">ESAVI Total</TableHead>
                <TableHead className="text-right">Taxa (por 100k)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fabricanteData.map((fab) => (
                <TableRow key={fab.id}>
                  <TableCell className="font-medium">{fab.nome}</TableCell>
                  <TableCell className="text-right">
                    {(fab.distribuidas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    {(fab.aplicadas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-semibold text-secondary">
                      {fab.eficiencia}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {fab.esavi.toLocaleString('pt-BR')}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-warning font-medium">
                      {fab.taxaEsavi}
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
