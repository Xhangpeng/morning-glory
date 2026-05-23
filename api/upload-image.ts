export const config = {
  runtime: "edge",
};

const adminEmails = String(process.env.VITE_FIREBASE_ADMIN_EMAILS ?? "tejsinghsaud55@gmail.com")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

function cleanFileName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function extensionFromMimeType(type: string) {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  return "jpg";
}

async function getFirebaseEmail(idToken: string) {
  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  if (!apiKey) throw new Error("Firebase API key is not configured.");

  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) throw new Error("Firebase login could not be verified.");

  const payload = await response.json();
  const email = payload?.users?.[0]?.email;
  return typeof email === "string" ? email.toLowerCase() : "";
}

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  try {
    const authorization = request.headers.get("authorization") ?? "";
    const idToken = authorization.startsWith("Bearer ") ? authorization.slice("Bearer ".length) : "";
    if (!idToken) return Response.json({ error: "Missing admin login token." }, { status: 401 });

    const email = await getFirebaseEmail(idToken);
    if (!adminEmails.includes(email)) {
      return Response.json({ error: "This Google account is not allowed to upload images." }, { status: 403 });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "school-images";

    if (!supabaseUrl || !serviceRoleKey) {
      return Response.json({ error: "Supabase upload service is not configured." }, { status: 500 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folderValue = formData.get("folder");
    const folder = folderValue === "notices" ? "notices" : "gallery";

    if (!(file instanceof File)) {
      return Response.json({ error: "Image file is required." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return Response.json({ error: "Only image uploads are allowed." }, { status: 400 });
    }

    if (file.size > 50 * 1024 * 1024) {
      return Response.json({ error: "Image must be 50 MB or smaller on the free Supabase plan." }, { status: 400 });
    }

    const safeName = cleanFileName(file.name || `image.${extensionFromMimeType(file.type)}`);
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const uploadUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${bucket}/${storagePath}`;

    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        authorization: `Bearer ${serviceRoleKey}`,
        "cache-control": "3600",
        "content-type": file.type,
        "x-upsert": "true",
      },
      body: file,
    });

    if (!uploadResponse.ok) {
      const message = await uploadResponse.text();
      return Response.json({ error: message || "Supabase image upload failed." }, { status: 502 });
    }

    const publicUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${storagePath}`;
    return Response.json({
      src: publicUrl,
      storagePath: `supabase://${bucket}/${storagePath}`,
    });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Upload failed." }, { status: 500 });
  }
}
