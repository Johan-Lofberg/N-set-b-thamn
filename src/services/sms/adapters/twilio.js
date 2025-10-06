import axios from "axios";
export async function sendTwilio({ to, message }) {
  const { data } = await axios.post("/api/sms", { to, message });
  return data; // { id, status }
}
