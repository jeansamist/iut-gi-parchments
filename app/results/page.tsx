import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IconDownload } from "@tabler/icons-react";
import { parse as csvParse } from "csv-parse";
import { promises as fs } from "fs";
import Link from "next/link";
import path from "path";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const full_name = (await searchParams).full_name;
  const dataDir = path.join(process.cwd()); // Assuming your data is in a 'data' folder
  const filePath = path.join(dataDir, "students.csv");

  const rawData = await fs.readFile(filePath, "utf-8");
  const parsedData = (await csvParse(rawData, {
    columns: true,
  }).toArray()) as Array<{
    parrains: string;
    contact: string;
    filleul: string;
  }>;
  // Find the students that match the search term (filleul) by full_name with case-insensitive match and trimming spaces and ignoring extra spaces and a correspondance minimum of 3 characters
  const students = parsedData.filter((student) => {
    if (typeof full_name !== "string") return false;
    const normalizedFilleul = student.filleul
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    const normalizedSearch = full_name
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    return (
      normalizedFilleul.includes(normalizedSearch) &&
      normalizedSearch.length >= 3
    );
  });

  if (students.length === 0) {
    return (
      <main className="px-6 pt-12">
        <Card className="container mx-auto">
          <CardHeader>
            <CardTitle>IUT Douala - Aucun résultat trouvé :(</CardTitle>
            <CardDescription className="text-destructive">
              Aucun résultat trouvé pour &quot;{full_name}&quot;
            </CardDescription>
          </CardHeader>
        </Card>
      </main>
    );
  }
  return (
    <main className="px-6 pt-12">
      <Card className="container mx-auto">
        <CardHeader>
          <CardTitle>
            IUT Douala - ({students.length}) Résultats trouvé
          </CardTitle>
          <CardDescription>
            Résultats trouvés pour &quot;{full_name}&quot;
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>Résultats trouvés</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">#</TableHead>
                <TableHead>Filleul</TableHead>
                <TableHead>Parrains</TableHead>
                <TableHead>Contact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {(index + 1).toString().padStart(3, "0")}
                  </TableCell>
                  <TableCell>{student.filleul}</TableCell>
                  <TableCell>{student.parrains}</TableCell>
                  <TableCell>{student.contact}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" asChild>
                      <Link
                        href={`/parchments/${encodeURIComponent(
                          student.filleul
                        )}.pdf`}
                        target="_blank"
                        download
                      >
                        <IconDownload /> Telecharger le parchemin
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
