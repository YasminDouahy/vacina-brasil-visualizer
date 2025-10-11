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
  LineChart,
  Line,
} from "recharts";
import { generateStateData, generateMonthlyData, generateFabricanteData } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function Distribuicao() {
  const [stateData] = useState(generateStateData());
  const [monthlyData] = useState(generateMonthlyData());
  const [fabricanteData] = useState(generateFabricanteData());

  const totalDistribuidas = stateData.reduce((sum, state) => sum + state.distribuidas, 0);
  const totalAplicadas = stateData.reduce((sum, state) => sum + state.aplicadas, 0);
  const taxaUtilizacao = ((totalAplicadas / totalDistribuidas) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Distribuição de Doses</h1>
        <p className="text-muted-foreground">
          Análise da distribuição de vacinas por região, período e fabricante
        </p>
      </div>

      <FilterBar />

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground">Total de Doses Distribuídas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">
              {(totalDistribuidas / 1000000).toFixed(1)}M
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Taxa de utilização: {taxaUtilizacao}%
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground">Evolução Mensal</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="distribuidas" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  name="Distribuídas"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Distribuição por Estado</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Distribuídas</TableHead>
                <TableHead className="text-right">Aplicadas</TableHead>
                <TableHead className="text-right">Taxa de Uso</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stateData.map((state) => (
                <TableRow key={state.uf}>
                  <TableCell className="font-medium">{state.nome}</TableCell>
                  <TableCell className="text-right">{(state.distribuidas / 1000000).toFixed(2)}M</TableCell>
                  <TableCell className="text-right">{(state.aplicadas / 1000000).toFixed(2)}M</TableCell>
                  <TableCell className="text-right">{state.eficiencia.toFixed(1)}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Distribuição por Fabricante</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fabricanteData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nome" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="distribuidas" fill="hsl(var(--chart-2))" name="Distribuídas" />
              <Bar dataKey="aplicadas" fill="hsl(var(--primary))" name="Aplicadas" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
