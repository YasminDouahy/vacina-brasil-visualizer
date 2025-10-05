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
import { generateFabricanteData } from "@/lib/mockData";

export default function Fabricantes() {
  const [fabricanteData] = useState(generateFabricanteData());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Fabricantes</h1>
        <p className="text-muted-foreground">
          Análise de desempenho por fabricante de vacinas
        </p>
      </div>

      <FilterBar />

      <div className="grid md:grid-cols-2 gap-6">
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
                <Bar dataKey="distribuidas" fill="#8884d8" name="Distribuídas" />
                <Bar dataKey="aplicadas" fill="#82ca9d" name="Aplicadas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground">Eficiência por Fabricante</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fabricanteData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="eficiencia" fill="#ffc658" name="Eficiência (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Resumo Detalhado</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {fabricanteData.map((fab) => (
              <div key={fab.id} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{fab.nome}</h3>
                  <div className="text-sm text-muted-foreground">ID: {fab.id}</div>
                </div>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {(fab.distribuidas / 1000000).toFixed(1)}M
                    </div>
                    <div className="text-sm text-muted-foreground">Distribuídas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {(fab.aplicadas / 1000000).toFixed(1)}M
                    </div>
                    <div className="text-sm text-muted-foreground">Aplicadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {fab.eficiencia.toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Eficiência</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {fab.taxaEsavi}
                    </div>
                    <div className="text-sm text-muted-foreground">ESAVI/100k</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
