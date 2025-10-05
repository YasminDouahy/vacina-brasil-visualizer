import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FilterBar from "@/components/FilterBar";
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
import { Badge } from "@/components/ui/badge";
import { generateEsaviData } from "@/lib/mockData";

export default function Esavi() {
  const [esaviData] = useState(generateEsaviData());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Eventos Adversos</h1>
        <p className="text-muted-foreground">
          Monitoramento de eventos adversos pós-vacinação (ESAVI)
        </p>
      </div>

      <FilterBar />

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground">Distribuição por Tipo de ESAVI</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={esaviData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tipo" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#8884d8" name="Total" />
                <Bar dataKey="leves" fill="#82ca9d" name="Leves" />
                <Bar dataKey="graves" fill="#ffc658" name="Graves" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground">Resumo dos ESAVI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {esaviData.map((item) => (
                <div key={item.tipo} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">{item.tipo}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.total.toLocaleString()} casos totais
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {item.leves.toLocaleString()} leves
                    </Badge>
                    <Badge variant="destructive">
                      {item.graves.toLocaleString()} graves
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Taxa de ESAVI por 100k Doses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {esaviData.slice(0, 4).map((item) => (
              <div key={item.tipo} className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">
                  {((item.total / 100000) * 100).toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">{item.tipo}</div>
                <div className="text-xs text-muted-foreground">por 100k doses</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
