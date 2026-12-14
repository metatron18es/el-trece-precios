// Comprueba una contraseña sin exponer el valor correcto: el front-end nunca
// guarda la contraseña en su código, solo envía lo que la persona ha escrito
// y este endpoint responde si coincide con EDIT_PIN (variable de entorno).
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "x-edit-pin");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Método no soportado." });
  }

  const { EDIT_PIN } = process.env;

  if (!EDIT_PIN) {
    return res.status(200).json({ required: false, ok: true });
  }

  const pin = req.headers["x-edit-pin"] || "";
  return res.status(200).json({ required: true, ok: pin === EDIT_PIN });
}
