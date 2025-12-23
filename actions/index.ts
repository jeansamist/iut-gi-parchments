import { searchSchema } from "@/schemas";
import { redirect } from "next/navigation";

export async function saveSearchAndRedirect(formData: FormData) {
  "use server";
  const full_name = formData.get("full_name") as string;
  const phone = formData.get("phone") as string;

  const validatedFields = searchSchema.safeParse({
    full_name,
    phone,
  });
  if (!validatedFields.success) {
    redirect(
      `/?error_message=${encodeURIComponent(
        Object.values(validatedFields.error.flatten().fieldErrors)
          .flat()
          .join(", ")
      )}&full_name=${encodeURIComponent(full_name)}&phone=${encodeURIComponent(
        phone
      )}`
    );
  }
  redirect(
    `/results?full_name=${encodeURIComponent(validatedFields.data.full_name)}`
  );
}
