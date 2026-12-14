function ghHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "el-trece-precios",
  };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-edit-pin");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const {
    GITHUB_TOKEN,
    GITHUB_OWNER,
    GITHUB_REPO,
    FILE_PATH = "data/precios.json",
    EDIT_PIN,
  } = process.env;

  if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO) {
    return res.status(500).json({
      error: "Faltan variables de entorno (GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO) en Vercel.",
    });
  }

  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`;

  if (req.method === "GET") {
    const r = await fetch(apiUrl, { headers: ghHeaders(GITHUB_TOKEN) });
    if (!r.ok) {
      return res.status(502).json({ error: "No se pudo leer el archivo de precios en GitHub." });
    }
    const data = await r.json();
    const content = Buffer.from(data.content, "base64").toString("utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(JSON.parse(content));
  }

  if (req.method === "POST") {
    // EDIT_PIN es opcional. El valor correcto nunca está en el código del
    // front-end: solo se compara aquí, en el servidor, contra lo que la
    // persona ha escrito (ver api/verify-pin.js para la comprobación previa).
    if (EDIT_PIN && req.headers["x-edit-pin"] !== EDIT_PIN) {
      return res.status(401).json({ error: "PIN incorrecto." });
    }

    const body = req.body;
    if (!body || !body.left || !body.right) {
      return res.status(400).json({ error: "Datos de precios no válidos." });
    }

    const getR = await fetch(apiUrl, { headers: ghHeaders(GITHUB_TOKEN) });
    const current = getR.ok ? await getR.json() : null;
    const sha = current ? current.sha : undefined;

    const contentStr = JSON.stringify(body, null, 2);
    const putR = await fetch(apiUrl, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN),
      body: JSON.stringify({
        message: "Actualizar precios desde la web",
        content: Buffer.from(contentStr, "utf-8").toString("base64"),
        sha,
      }),
    });

    if (!putR.ok) {
      const detail = await putR.text();
      return res.status(502).json({ error: "No se pudo guardar en GitHub.", detail });
    }

    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: "Método no soportado." });
}
