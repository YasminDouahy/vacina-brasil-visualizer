import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FilterBar } from "@/components/FilterBar";

export default function Qualidade() {
  const qualityMetrics = [
    { campo: "Idade", completude: 94.2, status: "Boa" },
    { campo: "Sexo", completude: 96.8, status: "Excelente" },
    { campo: "Município", completude: 88.5, status: "Regular" },
    { campo: "Data de Vacinação", completude: 99.1, status: "Excelente" },
    { campo: "Fabricante", completude: 97.3, status: "Excelente" },
    { campo: "Lote", completude: 85.2, status: "Regular" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Excelente":
        return "text-secondary";
      case "Boa":
        return "text-info";
      case "Regular":
        return "text-warning";
      default:
        return "text-destructive";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Qualidade dos Dados</h1>
        <p className="text-muted-foreground">
          Avaliação da completude e consistência dos dados
        </p>
      </div>

      <FilterBar />

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground">Completude dos Dados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {qualityMetrics.map((metric) => (
            <div key={metric.campo} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-foreground">{metric.campo}</span>
                  <span className={`text-sm font-semibold ${getStatusColor(metric.status)}`}>
                    {metric.status}
                  </span>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {metric.completude}%
                </span>
              </div>
              <Progress value={metric.completude} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Registros Válidos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-secondary">92.4%</p>
            <p className="text-sm text-muted-foreground mt-1">
              De 420M registros totais
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Inconsistências</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-warning">31.8M</p>
            <p className="text-sm text-muted-foreground mt-1">
              Requerem revisão manual
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Última Atualização</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-info">Hoje</p>
            <p className="text-sm text-muted-foreground mt-1">
              10/03/2025 - 08:30
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
