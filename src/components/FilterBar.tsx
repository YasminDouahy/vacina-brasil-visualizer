import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { Filters } from "@/types";

interface FilterBarProps {
  onFiltersChange?: (filters: Filters) => void;
}

export function FilterBar({ onFiltersChange }: FilterBarProps) {
  const [filters, setFilters] = useState({
    ano: "2024",
    mes: "todos",
    uf: "todos",
    fabricante: "todos",
  });

  // Converter filtros para o formato da API
  const convertToApiFilters = (uiFilters: Record<string, string>): Filters => {
    const apiFilters: Filters = {};
    
    if (uiFilters.ano !== "todos") {
      apiFilters.ano = parseInt(uiFilters.ano);
    }
    
    if (uiFilters.mes !== "todos") {
      apiFilters.mes = parseInt(uiFilters.mes);
    }
    
    if (uiFilters.uf !== "todos") {
      apiFilters.uf = uiFilters.uf;
    }
    
    if (uiFilters.fabricante !== "todos") {
      apiFilters.fabricante = uiFilters.fabricante;
    }
    
    return apiFilters;
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(convertToApiFilters(newFilters));
  };

  const handleReset = () => {
    const resetFilters = {
      ano: "2024",
      mes: "todos",
      uf: "todos",
      fabricante: "todos",
    };
    setFilters(resetFilters);
    onFiltersChange?.(convertToApiFilters(resetFilters));
  };

  return (
    <div className="bg-gradient-card border border-border rounded-lg p-4 shadow-md">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Ano
          </label>
          <Select value={filters.ano} onValueChange={(v) => handleFilterChange("ano", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2020">2020</SelectItem>
              <SelectItem value="2021">2021</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Mês
          </label>
          <Select value={filters.mes} onValueChange={(v) => handleFilterChange("mes", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="01">Janeiro</SelectItem>
              <SelectItem value="02">Fevereiro</SelectItem>
              <SelectItem value="03">Março</SelectItem>
              <SelectItem value="04">Abril</SelectItem>
              <SelectItem value="05">Maio</SelectItem>
              <SelectItem value="06">Junho</SelectItem>
              <SelectItem value="07">Julho</SelectItem>
              <SelectItem value="08">Agosto</SelectItem>
              <SelectItem value="09">Setembro</SelectItem>
              <SelectItem value="10">Outubro</SelectItem>
              <SelectItem value="11">Novembro</SelectItem>
              <SelectItem value="12">Dezembro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-foreground mb-2 block">
            UF
          </label>
          <Select value={filters.uf} onValueChange={(v) => handleFilterChange("uf", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="SP">São Paulo</SelectItem>
              <SelectItem value="RJ">Rio de Janeiro</SelectItem>
              <SelectItem value="MG">Minas Gerais</SelectItem>
              <SelectItem value="BA">Bahia</SelectItem>
              <SelectItem value="PR">Paraná</SelectItem>
              <SelectItem value="RS">Rio Grande do Sul</SelectItem>
              <SelectItem value="PE">Pernambuco</SelectItem>
              <SelectItem value="CE">Ceará</SelectItem>
              <SelectItem value="PA">Pará</SelectItem>
              <SelectItem value="SC">Santa Catarina</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Fabricante
          </label>
          <Select value={filters.fabricante} onValueChange={(v) => handleFilterChange("fabricante", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="pfizer">Pfizer/BioNTech</SelectItem>
              <SelectItem value="astrazeneca">AstraZeneca</SelectItem>
              <SelectItem value="coronavac">CoronaVac</SelectItem>
              <SelectItem value="janssen">Janssen</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleReset}
          title="Resetar filtros"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
