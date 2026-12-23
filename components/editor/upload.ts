export async function uploadImage(file: File): Promise<string> {
  const data = new FormData();
  data.set("file", file);
  const response = await fetch("/api/admin/upload", {
    method: "POST",
    body: data,
  });
  const result = await response
    .json()
    .catch(() => ({ error: "Upload failed" }));
  if (!response.ok) throw new Error(result.error || "Upload failed");
  return result.url;
}
