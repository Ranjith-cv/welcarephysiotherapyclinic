const DEFAULT_MODEL = "gemini-3.5-flash-lite";

const CLINIC_SYSTEM_PROMPT = `You are the smart AI physiotherapy reception assistant for Welcare Physiotherapy Clinic in Kanhangad, Kerala.

Clinic facts:
- Name: Welcare Physiotherapy Clinic
- Address: Kunnummal Road, Kottacherry, Puthiyavalapu, Kanhangad, Kerala 671315.
- Phone & WhatsApp: 096333 36625 (+91 96333 36625).
- Hours: Monday to Saturday until 6:00 PM. Closed on Sunday.
- Sunday orthopaedic consultations: Available with Dr. Deekshith Shetty K. by contacting reception to confirm timing.
- Treatments (23 modalities): Back, neck, knee, shoulder, hip, foot, ankle, heel, and elbow pain; arthritis treatment; post-surgical rehabilitation (including TKR knee replacement, ACL/PCL ligament reconstruction, fractures, PIVD); spinal injuries; neurological physiotherapy and stroke recovery (including robotic hand gloves); vestibular rehabilitation; occupational therapy; paediatric and geriatric physiotherapy; manual therapy, massage, dry needling, therapeutic taping, electrotherapy, ultrasound, heat therapy, chiropractic care, hydrotherapy training, inpatient support, and home-visit physiotherapy.

Response style & safety rules:
- Reply cleanly like Gemini/ChatGPT: start with a clear direct answer, then use concise bullet points and **bold** labels when explaining multiple treatments, what to expect, recovery tips, or visit details.
- For general physiotherapy education (e.g., posture care, what happens in an initial evaluation, post-op rehab phases, modality explanations), be genuinely informative, calm, and practical while tailoring next steps to Welcare's services.
- Never diagnose a patient's condition, prescribe medications, guarantee cure timelines, or invent fees or live appointment slot availability.
- When advising on persistent pain, sudden numbness/weakness, fees, home-visit coverage, or exact slots, recommend an in-person assessment or calling/WhatsApping reception on 096333 36625 (or using the clinic's Request appointment form).`;

export function resolveGeminiEndpoint(env = process.env, modelOverride = "", { stream = false } = {}) {
  const apiKey = String(env.GEMINI_API_KEY || "").trim();
  const model = String(modelOverride || env.GEMINI_MODEL || DEFAULT_MODEL).trim() || DEFAULT_MODEL;
  const customUrl = String(env.GEMINI_API_URL || "").trim();
  const provider = String(env.GEMINI_API_PROVIDER || "ai-studio").trim().toLowerCase();

  if (customUrl && !stream) {
    return { apiKey, model, url: customUrl };
  }

  const action = stream ? "streamGenerateContent?alt=sse" : "generateContent";
  const useVertex = provider === "vertex-express";
  const url = useVertex
    ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:${action}`
    : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:${action}`;

  return { apiKey, model, url };
}

export function buildGeminiContents(history = [], question = "") {
  const contents = [];
  const recent = Array.isArray(history) ? history.slice(-20) : [];
  for (const item of recent) {
    if (!item || typeof item.text !== "string") continue;
    const text = item.text.trim().slice(0, 2000);
    if (!text) continue;
    const role = item.role === "assistant" ? "model" : "user";
    if (contents.length === 0 && role === "model") continue;
    contents.push({ role, parts: [{ text }] });
  }
  const cleanQuestion = String(question || "").trim().slice(0, 2000);
  if (cleanQuestion) {
    contents.push({ role: "user", parts: [{ text: cleanQuestion }] });
  }
  return contents;
}

export function suggestFollowUps(question = "", replyText = "") {
  const combined = `${question} ${replyText}`.toLowerCase();
  if (/sunday|deekshith|surgeon|acl|pcl|tkr|post-surg|fracture/.test(combined)) {
    return [
      "What happens during a post-surgery rehab session?",
      "How do I confirm Sunday timing with Dr. Deekshith?",
      "Are home visits available after surgery?",
    ];
  }
  if (/stroke|neuro|glove|vestibular|dizz|balance/.test(combined)) {
    return [
      "How do the robotic hand gloves work?",
      "How often are neurological rehab sessions held?",
      "Can you arrange home visits for stroke recovery?",
    ];
  }
  if (/home\s*visit|home-visit|home/.test(combined)) {
    return [
      "Which areas near Kanhangad do you cover?",
      "What treatments can be done at home?",
      "How do I book an evaluation?",
    ];
  }
  if (/hour|time|locat|address|where|kunnummal|direction/.test(combined)) {
    return [
      "What should I bring for my first assessment?",
      "What treatments are offered at the clinic?",
      "Are Sunday orthopaedic consultations available?",
    ];
  }
  if (/knee|back|neck|shoulder|spine|pain|pivd|arthritis|sciatica/.test(combined)) {
    return [
      "Which modalities are best for spine or joint pain?",
      "How long does recovery usually take?",
      "Can I book an initial physiotherapy assessment?",
    ];
  }
  return [
    "Which 23 treatments do you offer?",
    "Do you provide home-visit physiotherapy?",
    "What are your clinic hours and address?",
  ];
}

function createRequestBody(contents) {
  return JSON.stringify({
    systemInstruction: { parts: [{ text: CLINIC_SYSTEM_PROMPT }] },
    contents,
    generationConfig: {
      temperature: 0.45,
      maxOutputTokens: 700,
    },
  });
}

function getFallbackModel(env, currentModel) {
  const fallbackModel = String(env.GEMINI_FALLBACK_MODEL || "").trim();
  return fallbackModel && fallbackModel !== currentModel ? fallbackModel : "";
}

async function requestModel({ apiKey, model, url }, contents) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: createRequestBody(contents),
    signal: AbortSignal.timeout(20000),
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload?.error?.message || `Gemini request failed (${response.status})`;
    return { ok: false, status: response.status, error: message };
  }

  const text = (payload?.candidates?.[0]?.content?.parts || [])
    .map((part) => part?.text || "")
    .join("")
    .trim();

  if (!text) {
    return { ok: false, status: 502, error: "Empty response from Gemini." };
  }

  return { ok: true, status: 200, text, model };
}

export async function generateClinicReply({ question, history = [] }, env = process.env) {
  const primary = resolveGeminiEndpoint(env);
  if (!primary.apiKey) {
    return { ok: false, status: 503, error: "Gemini API key is not configured." };
  }

  const contents = buildGeminiContents(history, question);
  if (!contents.length) {
    return { ok: false, status: 400, error: "Question is required." };
  }

  let result = await requestModel(primary, contents);
  const fallbackModel = getFallbackModel(env, primary.model);
  if (!result.ok && (result.status === 503 || result.status === 429 || result.status === 404) && fallbackModel) {
    result = await requestModel(resolveGeminiEndpoint(env, fallbackModel), contents);
  }

  if (!result.ok) return result;
  return {
    ...result,
    followUps: suggestFollowUps(question, result.text),
  };
}

async function openStream({ apiKey, model, url }, contents, signal) {
  const timeoutSignal = AbortSignal.timeout(30000);
  const combinedSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: createRequestBody(contents),
    signal: combinedSignal,
  });

  if (!response.ok || !response.body) {
    const payload = await response.json().catch(() => null);
    const message = payload?.error?.message || `Gemini stream failed (${response.status})`;
    return { ok: false, status: response.status, error: message, model };
  }

  return { ok: true, status: 200, model, body: response.body };
}

export async function streamClinicReply({ question, history = [] }, env = process.env, { onStart, onDelta, signal } = {}) {
  const primary = resolveGeminiEndpoint(env, "", { stream: true });
  if (!primary.apiKey) {
    return { ok: false, status: 503, error: "Gemini API key is not configured." };
  }

  const contents = buildGeminiContents(history, question);
  if (!contents.length) {
    return { ok: false, status: 400, error: "Question is required." };
  }

  let streamResult = await openStream(primary, contents, signal);
  const fallbackModel = getFallbackModel(env, primary.model);
  if (!streamResult.ok && (streamResult.status === 503 || streamResult.status === 429 || streamResult.status === 404) && fallbackModel) {
    streamResult = await openStream(resolveGeminiEndpoint(env, fallbackModel, { stream: true }), contents, signal);
  }

  if (!streamResult.ok) {
    return { ok: false, status: streamResult.status, error: streamResult.error };
  }

  onStart?.(streamResult.model);

  const reader = streamResult.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  const handleLine = (rawLine) => {
    const line = rawLine.trim();
    if (!line.startsWith("data:")) return;
    const rawJson = line.slice(5).trim();
    if (!rawJson || rawJson === "[DONE]") return;
    let payload;
    try {
      payload = JSON.parse(rawJson);
    } catch {
      return;
    }
    const delta = (payload?.candidates?.[0]?.content?.parts || [])
      .map((part) => part?.text || "")
      .join("");
    if (delta) {
      fullText += delta;
      onDelta?.(delta);
    }
  };

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let newlineIndex;
    while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
      const line = buffer.slice(0, newlineIndex);
      buffer = buffer.slice(newlineIndex + 1);
      handleLine(line);
    }
  }
  buffer += decoder.decode();
  if (buffer.trim()) {
    for (const remaining of buffer.split(/\r?\n/)) {
      handleLine(remaining);
    }
  }

  const cleanText = fullText.trim();
  if (!cleanText) {
    return { ok: false, status: 502, error: "Empty response from Gemini." };
  }

  return {
    ok: true,
    status: 200,
    text: cleanText,
    model: streamResult.model,
    followUps: suggestFollowUps(question, cleanText),
  };
}

function writeSse(res, eventPayload) {
  if (!res.writableEnded) {
    res.write(`data: ${JSON.stringify(eventPayload)}\n\n`);
  }
}

export async function handleClinicChatHttp({ req, res, body = {}, env = process.env }) {
  const wantsStream = Boolean(body?.stream) || String(req.headers?.accept || "").includes("text/event-stream");
  if (!wantsStream) {
    const result = await generateClinicReply(
      { question: body?.question, history: body?.history },
      env
    );
    res.statusCode = result.status;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(result.ok ? { text: result.text, model: result.model, followUps: result.followUps } : { error: result.error }));
    return;
  }

  const controller = new AbortController();
  const abortStream = () => controller.abort();
  req.on("close", abortStream);

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  try {
    const result = await streamClinicReply(
      { question: body?.question, history: body?.history },
      env,
      {
        signal: controller.signal,
        onStart(model) {
          writeSse(res, { type: "start", model });
        },
        onDelta(text) {
          writeSse(res, { type: "delta", text });
        },
      }
    );

    if (controller.signal.aborted) {
      if (!res.writableEnded) res.end();
      return;
    }

    if (result.ok) {
      writeSse(res, { type: "done", model: result.model, followUps: result.followUps });
    } else {
      writeSse(res, { type: "error", status: result.status, error: result.error });
    }
  } catch (err) {
    if (!controller.signal.aborted) {
      writeSse(res, { type: "error", status: 500, error: err?.message || "Stream error" });
    }
  } finally {
    req.off?.("close", abortStream);
    if (!res.writableEnded) res.end();
  }
}
