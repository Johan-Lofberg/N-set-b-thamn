export async function sendMock({ to, message }) {
  // Simulera nätverk
  await new Promise((res) => setTimeout(res, 300));
  console.log("MOCK SMS →", to, message);
  return { id: crypto.randomUUID(), status: "queued" };
}
