import { Syringe, Activity, TrendingUp, AlertCircle } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { Overview } from "@/types";

interface KpisProps {
  data: Overview | null;
  loading: boolean;
  error: string | null;
}

export function Kpis({ data, loading, error }: KpisProps) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="h-32 bg-muted animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-full p-8 text-center">
          <p className="text-muted-foreground">Erro ao carregar dados: {error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-full p-8 text-center">
          <p className="text-muted-foreground">Sem dados para este recorte</p>
        </div>
      </div>
    );
  }

  const taxaEsavi = ((data.esavi / data.aplicadas) * 100000).toFixed(2);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        title="Doses Distribuídas"
        value={(data.distribuídas / 1000000).toFixed(1) + "M"}
        subtitle="Total acumulado"
        icon={Syringe}
        variant="primary"
      />
      <KpiCard
        title="Doses Aplicadas"
        value={(data.aplicadas / 1000000).toFixed(1) + "M"}
        subtitle="Total acumulado"
        icon={Activity}
        variant="success"
      />
      <KpiCard
        title="Eficiência"
        value={data.eficiência.toFixed(1) + "%"}
        subtitle="Aplicadas / Distribuídas"
        icon={TrendingUp}
        variant="accent"
      />
      <KpiCard
        title="ESAVI"
        value={data.esavi.toLocaleString('pt-BR')}
        subtitle={`${taxaEsavi} por 100k doses`}
        icon={AlertCircle}
        variant="warning"
      />
    </div>
  );
}

