import { useState } from "react";
import { Syringe, Activity, TrendingUp, AlertCircle } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { FilterBar } from "@/components/FilterBar";
import {
  LineChart,
  Line,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateMonthlyData, generateStateData } from "@/lib/mockData";

export default function Dashboard() {
  const [monthlyData] = useState(generateMonthlyData());
  const [stateData] = useState(generateStateData());

  const totalDistribuidas = monthlyData.reduce((sum, d) => sum + d.distribuidas, 0);
  const totalAplicadas = monthlyData.reduce((sum, d) => sum + d.aplicadas, 0);
  const totalEsavi = monthlyData.reduce((sum, d) => sum + d.esavi, 0);
  const eficiencia = ((totalAplicadas / totalDistribuidas) * 100).toFixed(1);
  const taxaEsavi = ((totalEsavi / totalAplicadas) * 100000).toFixed(2);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Geral</h1>
        <p className="text-muted-foreground">
          Panorama completo da vacinação contra COVID-19 no Brasil
        </p>
      </div>

      <FilterBar />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Doses Distribuídas"
          value={(totalDistribuidas / 1000000).toFixed(1) + "M"}
          subtitle="Total acumulado"
          icon={Syringe}
          variant="primary"
        />
        <KpiCard
          title="Doses Aplicadas"
          value={(totalAplicadas / 1000000).toFixed(1) + "M"}
          subtitle="Total acumulado"
          icon={Activity}
          variant="success"
        />
        <KpiCard
          title="Eficiência"
          value={eficiencia + "%"}
          subtitle="Aplicadas / Distribuídas"
          icon={TrendingUp}
          variant="accent"
        />
        <KpiCard
          title="ESAVI"
          value={totalEsavi.toLocaleString('pt-BR')}
          subtitle={`${taxaEsavi} por 100k doses`}
          icon={AlertCircle}
          variant="warning"
        />
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Evolução Mensal (2024)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="distribuidas"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                name="Distribuídas"
              />
              <Line
                type="monotone"
                dataKey="aplicadas"
                stroke="hsl(var(--secondary))"
                strokeWidth={2}
                name="Aplicadas"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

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
              {stateData.slice(0, 5).map((state, idx) => (
                <TableRow key={state.uf}>
                  <TableCell className="font-medium">{idx + 1}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{state.nome}</div>
                      <div className="text-xs text-muted-foreground">{state.uf}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {(state.distribuidas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    {(state.aplicadas / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-semibold text-secondary">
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
