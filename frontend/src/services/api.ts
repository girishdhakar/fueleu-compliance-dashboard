export const API_URL = "http://localhost:3000";

export async function getRoutes() {
  const res = await fetch(`${API_URL}/routes`);
  return res.json();
}

export async function setBaseline(id: string) {
  await fetch(`${API_URL}/routes/${id}/baseline`, {
    method: "POST"
  });
}