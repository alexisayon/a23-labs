import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ModulePlaceholderProps = {
  title: string;
  description: string;
  phase: string;
};

export function ModulePlaceholder({
  title,
  description,
  phase,
}: ModulePlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>Módulo planificado para {phase}.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Esta vista es el contenedor del dashboard. La lógica de negocio se
          implementará en la feature correspondiente.
        </CardContent>
      </Card>
    </div>
  );
}
