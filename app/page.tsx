import { saveSearchAndRedirect } from "@/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const fullName = (await searchParams).full_name;
  const phone = (await searchParams).phone;
  const errorMessage = (await searchParams).error_message;
  return (
    <main className="px-6 pt-12">
      <Card className="container mx-auto">
        <CardHeader>
          <CardTitle>IUT Douala - Parchemin de parainage</CardTitle>
          <CardDescription>
            Veuillez remplir le formulaire ci-dessous pour retrouver et
            telecharger votre parchemin de parainage.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {errorMessage && (
            <p className="text-sm text-red-600">Erreur: {errorMessage}</p>
          )}
          <form action={saveSearchAndRedirect}>
            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="full_name">Nom complet</FieldLabel>
                  <Input
                    id="full_name"
                    name="full_name"
                    autoComplete="off"
                    defaultValue={fullName}
                    placeholder="BAHA Ephraim Jean-Samuel"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Numéro de téléphone</FieldLabel>
                  <Input
                    id="phone"
                    name="phone"
                    autoComplete="off"
                    defaultValue={phone}
                    placeholder="654174367"
                  />
                </Field>
                <Field orientation="horizontal">
                  <Button type="submit">Rechercher</Button>
                  <Button variant="outline" type="button">
                    Effacer
                  </Button>
                </Field>
              </FieldGroup>
            </FieldSet>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
