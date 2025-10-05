import { useState, useEffect } from "react";
import { FilterBar } from "@/components/FilterBar";
import { Kpis } from "@/components/Kpis";
import { TimeSeries } from "@/components/TimeSeries";
import { RankingTable } from "@/components/RankingTable";
import { getOverview, getTimeseries, getRankingUfs } from "@/lib/api";
import { Overview, TimePoint, RankingUf, Filters } from "@/types";

export default function Dashboard() {
  // Estados para os dados da API
  const [overviewData, setOverviewData] = useState<Overview | null>(null);
  const [timeseriesData, setTimeseriesData] = useState<TimePoint[] | null>(null);
  const [rankingData, setRankingData] = useState<RankingUf[] | null>(null);
  
  // Estados de carregamento
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [timeseriesLoading, setTimeseriesLoading] = useState(false);
  const [rankingLoading, setRankingLoading] = useState(false);
  
  // Estados de erro
  const [overviewError, setOverviewError] = useState<string | null>(null);
  const [timeseriesError, setTimeseriesError] = useState<string | null>(null);
  const [rankingError, setRankingError] = useState<string | null>(null);

  // Função para carregar dados
  const loadData = async (filters: Filters = {}) => {
    try {
      // Carregar overview
      setOverviewLoading(true);
      setOverviewError(null);
      const overview = await getOverview(filters);
      setOverviewData(overview);
    } catch (error) {
      setOverviewError(error instanceof Error ? error.message : 'Erro ao carregar dados de overview');
    } finally {
      setOverviewLoading(false);
    }

    try {
      // Carregar série temporal
      setTimeseriesLoading(true);
      setTimeseriesError(null);
      const timeseries = await getTimeseries(filters);
      setTimeseriesData(timeseries);
    } catch (error) {
      setTimeseriesError(error instanceof Error ? error.message : 'Erro ao carregar série temporal');
    } finally {
      setTimeseriesLoading(false);
    }

    try {
      // Carregar ranking
      setRankingLoading(true);
      setRankingError(null);
      const ranking = await getRankingUfs(filters);
      setRankingData(ranking);
    } catch (error) {
      setRankingError(error instanceof Error ? error.message : 'Erro ao carregar ranking');
    } finally {
      setRankingLoading(false);
    }
  };

  // Carregar dados iniciais
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Geral</h1>
        <p className="text-muted-foreground">
          Panorama completo da vacinação contra COVID-19 no Brasil
        </p>
      </div>

      <FilterBar onFiltersChange={loadData} />

      <Kpis 
        data={overviewData} 
        loading={overviewLoading} 
        error={overviewError} 
      />

      <TimeSeries 
        data={timeseriesData} 
        loading={timeseriesLoading} 
        error={timeseriesError} 
      />

      <RankingTable 
        data={rankingData} 
        loading={rankingLoading} 
        error={rankingError} 
      />
    </div>
  );
}
