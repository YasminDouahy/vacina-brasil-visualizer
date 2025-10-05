import { useState, useEffect } from "react";
import { FilterBar } from "@/components/FilterBar";
import { Kpis } from "@/components/Kpis";
import { TimeSeries } from "@/components/TimeSeries";
import { RankingTable } from "@/components/RankingTable";
import { generateMonthlyData, generateStateData } from "@/lib/mockData";

export function Dashboard() {
  const [monthlyData, setMonthlyData] = useState(generateMonthlyData());
  const [stateData, setStateData] = useState(generateStateData());

  // Calcular KPIs totais
  const totalDistribuidas = stateData.reduce((sum, state) => sum + state.distribuidas, 0);
  const totalAplicadas = stateData.reduce((sum, state) => sum + state.aplicadas, 0);
  const eficienciaGeral = ((totalAplicadas / totalDistribuidas) * 100).toFixed(1);
  const totalEsavi = stateData.reduce((sum, state) => sum + Math.floor(Math.random() * 1000), 0);

  const kpisData = {
    distribuídas: totalDistribuidas,
    aplicadas: totalAplicadas,
    eficiência: parseFloat(eficienciaGeral),
    esavi: totalEsavi,
  };

  // Converter dados mensais para o formato esperado pelo TimeSeries
  const timeseriesData = monthlyData.map((item, index) => ({
    ano: 2021,
    mês: index + 1,
    uf: 'BR',
    distribuídas: item.distribuidas,
    aplicadas: item.aplicadas,
    eficiência: ((item.aplicadas / item.distribuidas) * 100),
    esavi: item.esavi,
  }));

  // Converter dados dos estados para o formato esperado pelo RankingTable
  const rankingData = stateData.map(state => ({
    uf: state.uf,
    nome: state.nome,
    distribuídas: state.distribuidas,
    aplicadas: state.aplicadas,
    eficiência: state.eficiencia,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Geral</h1>
        <p className="text-muted-foreground">
          Panorama completo da vacinação contra COVID-19 no Brasil
        </p>
      </div>

      <FilterBar />

      <Kpis data={kpisData} />

      <TimeSeries data={timeseriesData} />

      <RankingTable data={rankingData} />
    </div>
  );
}
