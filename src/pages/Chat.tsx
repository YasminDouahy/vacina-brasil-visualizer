import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare } from "lucide-react";

export default function Chat() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Pergunte aos Dados</h1>
        <p className="text-muted-foreground">
          Faça perguntas em linguagem natural sobre os dados de vacinação
        </p>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Chat com Dados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 min-h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground text-center">
                Esta funcionalidade será implementada usando Lovable AI.
                <br />
                <span className="text-sm">
                  Configure Lovable Cloud para habilitar o chat interativo.
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Ex: Quantas doses foram aplicadas em São Paulo em 2024?"
                className="flex-1"
                disabled
              />
              <Button disabled>Enviar</Button>
            </div>

            <div className="bg-info/10 border border-info/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                <strong>Exemplos de perguntas:</strong>
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                <li>Qual estado tem a melhor eficiência na vacinação?</li>
                <li>Quantos eventos adversos graves foram registrados em 2023?</li>
                <li>Qual fabricante tem a menor taxa de ESAVI?</li>
                <li>Compare a vacinação entre SP e RJ</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
