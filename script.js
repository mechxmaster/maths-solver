// ══════════════════════════════════════════════════════════════
//  NCERT Class 9 — Ganita Manjari  |  AI Math Solver
//  Powered by Google Gemini AI
// ══════════════════════════════════════════════════════════════

// ── Chapter Formulas Data ──────────────────────────────────────
const formulas = {
  ch1: [
    "Point: (x, y) on a Cartesian plane",
    "Distance from origin: √(x² + y²)",
    "Distance between two points: √((x₂−x₁)² + (y₂−y₁)²)",
    "Midpoint: ((x₁+x₂)/2 , (y₁+y₂)/2)",
    "Quadrant I: (+,+)  II: (−,+)  III: (−,−)  IV: (+,−)"
  ],
  ch2: [
    "Linear polynomial: p(x) = ax + b  (a ≠ 0)",
    "Zero/root: x = −b/a",
    "Graph: straight line with slope a and y-intercept b",
    "Slope of line: m = (y₂−y₁)/(x₂−x₁)",
    "Equation of line: y = mx + c"
  ],
  ch3: [
    "ℕ = {1,2,3,…}  |  𝕎 = {0,1,2,…}  |  ℤ = {…,−1,0,1,…}",
    "Rational numbers: p/q where p,q ∈ ℤ, q ≠ 0",
    "Irrational numbers: non-terminating, non-repeating (e.g. √2, π)",
    "aᵐ × aⁿ = aᵐ⁺ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  aᵐ/aⁿ = aᵐ⁻ⁿ",
    "√(a×b) = √a × √b  (a, b ≥ 0)"
  ],
  ch4: [
    "(a + b)² = a² + 2ab + b²",
    "(a − b)² = a² − 2ab + b²",
    "(a + b)(a − b) = a² − b²",
    "(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
    "(a + b)³ = a³ + 3a²b + 3ab² + b³",
    "(a − b)³ = a³ − 3a²b + 3ab² − b³",
    "a³ + b³ = (a+b)(a²−ab+b²)",
    "a³ − b³ = (a−b)(a²+ab+b²)",
    "a³+b³+c³−3abc = (a+b+c)(a²+b²+c²−ab−bc−ca)"
  ],
  ch5: [
    "Circumference: C = 2πr",
    "Area of circle: A = πr²",
    "Arc length: l = rθ  (θ in radians)",
    "Sector area: A = ½r²θ",
    "sin²θ + cos²θ = 1",
    "tan θ = sin θ / cos θ",
    "Period of sin/cos = 2π  |  Amplitude of A·sin(Bx) = A, Period = 2π/B"
  ],
  ch6: [
    "Perimeter of rectangle: P = 2(l + b)",
    "Area of rectangle: A = l × b",
    "Area of square: A = s²",
    "Area of triangle: A = ½ × base × height",
    "Heron's formula: A = √(s(s−a)(s−b)(s−c)),  s = (a+b+c)/2",
    "Area of parallelogram: A = base × height",
    "Area of trapezium: A = ½(a+b)×h",
    "Lateral SA of cylinder: 2πrh  |  Total SA: 2πr(r+h)",
    "Volume of cylinder: πr²h"
  ],
  ch7: [
    "P(E) = Favourable outcomes / Total outcomes",
    "0 ≤ P(E) ≤ 1",
    "P(E) + P(Ē) = 1  (complementary events)",
    "P(impossible event) = 0  |  P(certain event) = 1",
    "P(A∪B) = P(A) + P(B) − P(A∩B)",
    "Experimental: P(E) = (Times E occurred) / (Total trials)"
  ],
  ch8: [
    "AP: a, a+d, a+2d, …",
    "nth term of AP: aₙ = a + (n−1)d",
    "Sum of AP: Sₙ = n/2 × (2a + (n−1)d)  =  n/2 × (first + last)",
    "GP: a, ar, ar², …",
    "nth term of GP: aₙ = a × rⁿ⁻¹",
    "Sum of GP: Sₙ = a(rⁿ−1)/(r−1)  (r ≠ 1)",
    "Infinite GP (|r|<1): S∞ = a/(1−r)"
  ]
};

const chapters = {
  ch1: "Ch 1: Orienting Yourself — Coordinates",
  ch2: "Ch 2: Introduction to Linear Polynomials",
  ch3: "Ch 3: The World of Numbers",
  ch4: "Ch 4: Exploring Algebraic Identities",
  ch5: "Ch 5: I'm Up and Down, and Round and Round",
  ch6: "Ch 6: Measuring Space — Perimeter and Area",
  ch7: "Ch 7: The Mathematics of Maybe — Probability",
  ch8: "Ch 8: Predicting What Comes Next — Sequences & Progressions"
};

// ── Populate dropdown ──────────────────────────────────────────
const select = document.getElementById("topic");
Object.keys(chapters).forEach(key => {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = chapters[key];
  select.appendChild(opt);
});
select.addEventListener("change", showFormulas);

function showFormulas() {
  const list = formulas[select.value] || [];
  document.getElementById("formulas").innerHTML =
    list.map(f => `<li>${f}</li>`).join("");
}
showFormulas();

// ── API Key Management ─────────────────────────────────────────
const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

function getApiKey() {
  return localStorage.getItem("gemini_api_key") || "";
}

function saveApiKey() {
  const key = document.getElementById("api-key-input").value.trim();
  const msg = document.getElementById("api-save-msg");
  if (!key) {
    showMsg(msg, "⚠️ Please paste a valid API key.", "warn");
    return;
  }
  localStorage.setItem("gemini_api_key", key);
  updateApiDot(true);
  showMsg(msg, "✅ API key saved!", "ok");
  // Collapse after saving
  setTimeout(() => collapseApiSection(), 1200);
}

function showMsg(el, text, type) {
  el.textContent = text;
  el.className = "api-save-msg " + type;
  setTimeout(() => { el.textContent = ""; el.className = "api-save-msg"; }, 4000);
}

function updateApiDot(hasKey) {
  const dot = document.getElementById("api-status-dot");
  dot.className = hasKey ? "dot dot-green" : "dot dot-red";
}

function toggleApiSection() {
  const body = document.getElementById("api-body");
  const chevron = document.getElementById("api-chevron");
  const open = body.style.display !== "none";
  body.style.display = open ? "none" : "block";
  chevron.style.transform = open ? "rotate(0deg)" : "rotate(180deg)";
}

function collapseApiSection() {
  document.getElementById("api-body").style.display = "none";
  document.getElementById("api-chevron").style.transform = "rotate(0deg)";
}

// On load: pre-fill saved key and update dot
window.addEventListener("DOMContentLoaded", () => {
  const saved = getApiKey();
  if (saved) {
    document.getElementById("api-key-input").value = saved;
    updateApiDot(true);
    collapseApiSection();
  }
});

// ── Gemini AI Call ─────────────────────────────────────────────
async function askGemini(prompt, imageBase64 = null, mimeType = null) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No API key found. Please add your Gemini API key in the settings above.");
  }

  const parts = [];

  // Add image first if provided
  if (imageBase64 && mimeType) {
    parts.push({ inline_data: { mime_type: mimeType, data: imageBase64 } });
  }
  parts.push({ text: prompt });

  const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 2048 }
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${res.status}`);
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
}

// ── Text Solver ────────────────────────────────────────────────
async function solve() {
  const input = document.getElementById("input").value.trim();
  if (!input) {
    document.getElementById("input").focus();
    return;
  }

  const resultBox = document.getElementById("result-box");
  const resultEl  = document.getElementById("result");
  const solveBtn  = document.getElementById("solve-btn");

  resultBox.style.display = "block";
  resultEl.innerHTML = `<div class="thinking"><span class="thinking-spinner"></span>Solving your problem…</div>`;
  solveBtn.disabled = true;
  solveBtn.textContent = "Solving…";

  const prompt = `You are a helpful and friendly NCERT Class 9 mathematics tutor (Ganita Manjari 2026-27 edition).

Solve the following problem step by step. Rules:
- Show ALL working clearly, step by step.
- Use proper mathematical notation.
- If it is a simple arithmetic expression, just evaluate it.
- If it is a word problem, identify the given information first, then set up and solve.
- If it is an equation, solve algebraically showing each step.
- End with a clear "Final Answer:" line.
- Keep it student-friendly and easy to follow.

Problem: ${input}`;

  try {
    const answer = await askGemini(prompt);
    resultEl.innerHTML = formatAnswer(answer);
  } catch (err) {
    resultEl.innerHTML = `<div class="error-msg">❌ ${err.message}</div>`;
  } finally {
    solveBtn.disabled = false;
    solveBtn.textContent = "Solve";
  }
}

// ── Image Solver ───────────────────────────────────────────────
async function handleImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = "";

  const ocrArea   = document.getElementById("ocr-area");
  const preview   = document.getElementById("ocr-preview");
  const spinner   = document.getElementById("ocr-spinner");
  const msg       = document.getElementById("ocr-msg");
  const resultBox = document.getElementById("result-box");
  const resultEl  = document.getElementById("result");
  const inputEl   = document.getElementById("input");

  // Show image preview
  const url = URL.createObjectURL(file);
  preview.src = url;
  ocrArea.style.display = "block";
  spinner.style.display = "inline-block";
  msg.textContent = "📸 Sending image to AI…";
  resultBox.style.display = "none";
  resultEl.innerHTML = "";

  try {
    const base64   = await fileToBase64(file);
    const mimeType = file.type || "image/jpeg";

    const prompt = `You are a helpful NCERT Class 9 mathematics tutor (Ganita Manjari 2026-27).

A student has uploaded a photo of a math problem. Your tasks:
1. **Read the problem** carefully from the image (even if handwritten or printed).
2. **State the problem** clearly at the top: "**Problem:** ..."
3. **Solve it step by step**, showing all working.
4. **End with a clear "Final Answer:" line.**

Be thorough but student-friendly. If the image has multiple questions, solve all of them.`;

    spinner.style.display = "inline-block";
    msg.textContent = "🤖 AI is reading and solving your problem…";

    const answer = await askGemini(prompt, base64, mimeType);

    spinner.style.display = "none";
    msg.textContent = "✅ Problem solved from image!";
    inputEl.value = "📷 Solved from uploaded image";

    resultBox.style.display = "block";
    resultEl.innerHTML = formatAnswer(answer);

  } catch (err) {
    spinner.style.display = "none";
    msg.textContent = "❌ " + err.message;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ── File → base64 ──────────────────────────────────────────────
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ── Format Gemini markdown response ───────────────────────────
function formatAnswer(text) {
  let html = text
    // Bold
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    // Italic
    .replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, "<em>$1</em>")
    // Headings
    .replace(/^#{1,3}\s+(.+)$/gm, "<h4>$1</h4>")
    // Inline code
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    // "Final Answer:" highlight
    .replace(/(Final Answer:)/gi, '<span class="final-answer">$1</span>')
    // Steps: "Step 1:", "Step 2:" etc.
    .replace(/(Step\s*\d+:)/gi, '<span class="step-label">$1</span>')
    // "Given:", "Solution:", "Problem:"
    .replace(/^(Given:|Solution:|Problem:|Note:|Formula used:|Formula:)/gm,
      '<span class="section-tag">$1</span>')
    // Newlines → <br>
    .replace(/\n/g, "<br>");
  return `<div class="answer-body">${html}</div>`;
}

// ── Copy solution ─────────────────────────────────────────────
function copyResult() {
  const text = document.getElementById("result").innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector(".copy-btn");
    btn.textContent = "✅ Copied!";
    setTimeout(() => {
      btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
    }, 2000);
  });
}
