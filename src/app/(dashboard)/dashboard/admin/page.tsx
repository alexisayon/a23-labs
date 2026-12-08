import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
        <p className="text-muted-foreground">
          Área restringida a usuarios con rol admin.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Panel de administración</CardTitle>
          <CardDescription>
            Aquí se montarán gestión de usuarios, módulos y billing (Fases 3–5).
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Acceso verificado por proxy según el rol en <code>profiles</code>.
        </CardContent>
      </Card>
    </div>
  );
}
