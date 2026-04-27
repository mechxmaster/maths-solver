const formulas = {
  ch1: [
    "Point: (x, y) on a Cartesian plane",
    "Distance from origin: √(x² + y²)",
    "Distance between two points: √((x₂−x₁)² + (y₂−y₁)²)",
    "Midpoint: ((x₁+x₂)/2 , (y₁+y₂)/2)",
    "Quadrant I: (+, +) | II: (−, +) | III: (−, −) | IV: (+, −)"
  ],
  ch2: [
    "Linear polynomial: p(x) = ax + b  (a ≠ 0)",
    "Zero/root: x = −b/a",
    "Graph: straight line with slope a and y-intercept b",
    "Slope of line through (x₁,y₁) and (x₂,y₂): m = (y₂−y₁)/(x₂−x₁)",
    "Equation of line: y = mx + c"
  ],
  ch3: [
    "Natural numbers ℕ = {1, 2, 3, …}",
    "Whole numbers 𝕎 = {0, 1, 2, …}",
    "Integers ℤ = {…, −2, −1, 0, 1, 2, …}",
    "Rational numbers: p/q where p, q ∈ ℤ, q ≠ 0",
    "Irrational numbers: non-terminating, non-repeating decimals (e.g. √2, π)",
    "Real number line: every point represents a real number",
    "Laws of exponents: aᵐ × aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ",
    "√(a×b) = √a × √b  (a, b ≥ 0)"
  ],
  ch4: [
    "(a + b)² = a² + 2ab + b²",
    "(a − b)² = a² − 2ab + b²",
    "(a + b)(a − b) = a² − b²",
    "(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
    "(a + b)³ = a³ + 3a²b + 3ab² + b³",
    "(a − b)³ = a³ − 3a²b + 3ab² − b³",
    "a³ + b³ = (a + b)(a² − ab + b²)",
    "a³ − b³ = (a − b)(a² + ab + b²)",
    "a³ + b³ + c³ − 3abc = (a+b+c)(a²+b²+c²−ab−bc−ca)"
  ],
  ch5: [
    "Circumference of circle: C = 2πr",
    "Area of circle: A = πr²",
    "Arc length: l = rθ  (θ in radians)",
    "Sector area: A = ½r²θ",
    "Period of sin/cos: 2π",
    "sin²θ + cos²θ = 1",
    "tan θ = sin θ / cos θ",
    "Amplitude of y = A·sin(Bx): A, Period = 2π/B"
  ],
  ch6: [
    "Perimeter of rectangle: P = 2(l + b)",
    "Area of rectangle: A = l × b",
    "Perimeter of square: P = 4s",
    "Area of square: A = s²",
    "Area of triangle: A = ½ × base × height",
    "Heron's formula: A = √(s(s−a)(s−b)(s−c)), s = (a+b+c)/2",
    "Area of parallelogram: A = base × height",
    "Area of trapezium: A = ½(a + b) × h",
    "Area of circle: A = πr²",
    "Lateral surface area of cylinder: 2πrh",
    "Total surface area of cylinder: 2πr(r + h)",
    "Volume of cylinder: πr²h"
  ],
  ch7: [
    "P(E) = (Favourable outcomes) / (Total outcomes)",
    "0 ≤ P(E) ≤ 1",
    "P(E) + P(Ē) = 1  (complementary events)",
    "P(impossible event) = 0",
    "P(certain event) = 1",
    "P(A or B) = P(A) + P(B) − P(A and B)  (addition rule)",
    "Experimental probability: P(E) = (No. of times E occurred) / (Total trials)"
  ],
  ch8: [
    "Arithmetic Progression (AP): a, a+d, a+2d, …",
    "nth term of AP: aₙ = a + (n−1)d",
    "Sum of n terms of AP: Sₙ = n/2 × (2a + (n−1)d)",
    "Sum = n/2 × (first term + last term)",
    "Geometric Progression (GP): a, ar, ar², …",
    "nth term of GP: aₙ = a × rⁿ⁻¹",
    "Sum of n terms of GP: Sₙ = a(rⁿ − 1)/(r − 1)  (r ≠ 1)",
    "Sum of infinite GP (|r| < 1): S∞ = a / (1 − r)"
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

// Populate the <select> dropdown
const select = document.getElementById("topic");
Object.keys(chapters).forEach(key => {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = chapters[key];
  select.appendChild(opt);
});

select.addEventListener("change", showFormulas);

function showFormulas() {
  const topic = select.value;
  const list = formulas[topic] || [];
  const container = document.getElementById("formulas");
  container.innerHTML = list.map(f => `<li>${f}</li>`).join("");
}

function solve() {
  const input = document.getElementById("input").value;
  try {
    const result = math.evaluate(input);
    document.getElementById("result").innerText = "= " + result;
  } catch (err) {
    document.getElementById("result").innerText = "⚠️ Invalid expression";
  }
}

// ── Image-to-Math (OCR) ────────────────────────────────────────────────────
async function handleImage(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Reset file input so same file can be re-uploaded
  event.target.value = "";

  const ocrArea    = document.getElementById("ocr-area");
  const preview    = document.getElementById("ocr-preview");
  const spinner    = document.getElementById("ocr-spinner");
  const msg        = document.getElementById("ocr-msg");
  const resultEl   = document.getElementById("result");
  const inputEl    = document.getElementById("input");

  // Show preview image
  const url = URL.createObjectURL(file);
  preview.src = url;
  ocrArea.style.display = "block";
  spinner.style.display = "inline-block";
  msg.textContent = "🔍 Reading your image…";
  resultEl.textContent = "";

  try {
    // Run Tesseract OCR
    const { data: { text } } = await Tesseract.recognize(file, "eng", {
      logger: m => {
        if (m.status === "recognizing text") {
          msg.textContent = `🔍 Recognizing… ${Math.round(m.progress * 100)}%`;
        }
      }
    });

    // Clean and extract a math expression from the OCR result
    const extracted = extractMathExpression(text);

    spinner.style.display = "none";

    if (extracted) {
      msg.textContent = `✅ Detected: "${extracted}"`;
      inputEl.value = extracted;
      // Auto-solve
      solve();
    } else {
      msg.textContent = "⚠️ Couldn't detect a math expression. Try a clearer image or type manually.";
    }

  } catch (err) {
    spinner.style.display = "none";
    msg.textContent = "❌ OCR failed: " + err.message;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Tries to pull a solvable math expression out of raw OCR text.
 * Handles common OCR mis-reads: 'x' for '*', 'X' for '*', '÷' for '/', etc.
 */
function extractMathExpression(rawText) {
  // Normalise and replace common OCR artefacts
  let text = rawText
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/[xX]/g, "*")   // OCR often reads × as x
    .replace(/[–—]/g, "-")   // various dash types
    .replace(/\s+/g, " ")
    .trim();

  // Try to find longest substring that looks like a math expression
  // Pattern: digits, operators (+−*/^(). ), sqrt, pi, sin, cos, tan, log
  const mathPattern = /[\d\s\.\+\-\*\/\^\(\)sqrtpiSQRTPIsincostandlog]+/gi;
  const matches = text.match(mathPattern);

  if (!matches) return null;

  // Pick the longest candidate
  const best = matches
    .map(m => m.trim())
    .filter(m => m.length > 0 && /[\d]/.test(m))  // must contain a digit
    .sort((a, b) => b.length - a.length)[0];

  return best || null;
}

// ── Load default on page open ──────────────────────────────────────────────
showFormulas();
