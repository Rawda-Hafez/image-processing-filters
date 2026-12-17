/* ==========================================================================
   CS303 Vision Lab — Interactive Studio Logic
   ========================================================================== */

const ICONS = {
  gray: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" opacity="0.35"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  channel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><circle cx="8.5" cy="15" r="4"/><circle cx="15.5" cy="15" r="4"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  mult: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`,
  div: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"/><circle cx="12" cy="6.5" r="1.5" fill="currentColor"/><circle cx="12" cy="17.5" r="1.5" fill="currentColor"/></svg>`,
  invert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 21L21 3"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  hist: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="20" x2="20" y2="20"/><rect x="5" y="12" width="3" height="8"/><rect x="10.5" y="6" width="3" height="14"/><rect x="16" y="10" width="3" height="10"/></svg>`,
  blend: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="12" height="12" rx="2"/><rect x="9" y="7" width="12" height="12" rx="2"/></svg>`,
  upload2: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,
  blur: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity="0.5"/><circle cx="12" cy="12" r="10" opacity="0.25"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>`,
  noise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="7" r="1.2" fill="currentColor"/><circle cx="14" cy="5" r="1.2" fill="currentColor"/><circle cx="19" cy="10" r="1.2" fill="currentColor"/><circle cx="8" cy="14" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="5" cy="19" r="1.2" fill="currentColor"/><circle cx="18" cy="19" r="1.2" fill="currentColor"/></svg>`,
  morph: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5h6v6H5zM13 13h6v6h-6z"/><path d="M11 8h5v5"/></svg>`,
  seg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 3v9h9"/></svg>`,
  dither: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="4" height="4" fill="currentColor"/><rect x="12" y="4" width="4" height="4"/><rect x="8" y="10" width="4" height="4" fill="currentColor"/><rect x="16" y="10" width="4" height="4" fill="currentColor"/><rect x="4" y="16" width="4" height="4"/><rect x="12" y="16" width="4" height="4" fill="currentColor"/></svg>`,
  edge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18L10 6l5 8 5-6"/></svg>`,
};

const CATEGORIES = [
  {
    title: "1. Image Basics",
    ops: [
      { id: "gray_avg", name: "Gray Avg", icon: "gray", desc: "Unweighted RGB channel mean: (R + G + B) / 3.", params: [] },
      { id: "gray_weighted", name: "Gray Wgt", icon: "gray", desc: "Luminance weighted conversion: 0.30R + 0.59G + 0.11B.", params: [] },
      { id: "binary_manual", name: "Binary", icon: "sliders", desc: "Convert grayscale intensities into {0, 255} using threshold T.", params: ["threshold"] },
      { id: "red_channel", name: "Red Ch", icon: "channel", desc: "Extract Red color channel (True RGB or 2D intensity).", params: ["true_color"] },
      { id: "green_channel", name: "Green Ch", icon: "channel", desc: "Extract Green color channel (True RGB or 2D intensity).", params: ["true_color"] },
      { id: "blue_channel", name: "Blue Ch", icon: "channel", desc: "Extract Blue color channel (True RGB or 2D intensity).", params: ["true_color"] },
      { id: "rgb_all_channels", name: "All 3 RGB", icon: "channel", desc: "Show Original + Red, Green, and Blue channels in a 2x2 grid.", params: ["true_color"] },
    ],
  },
  {
    title: "2. Point Operations",
    ops: [
      { id: "point_add", name: "Add (+C)", icon: "plus", desc: "Brighten pixel-wise: y = clip(x + C, 0, 255).", params: ["constant"] },
      { id: "point_subtract", name: "Sub (-C)", icon: "minus", desc: "Darken pixel-wise: y = clip(x - C, 0, 255).", params: ["constant"] },
      { id: "point_multiply", name: "Mult (×C)", icon: "mult", desc: "Scale pixel intensities: y = clip(x * factor, 0, 255).", params: ["factor"] },
      { id: "point_divide", name: "Div (÷C)", icon: "div", desc: "Divide pixel intensities: y = clip(x / divisor, 0, 255).", params: ["divisor"] },
      { id: "complement", name: "Negative", icon: "invert", desc: "Photographic negative complement: y = 255 - x.", params: [] },
      { id: "brightness", name: "Brightness", icon: "sun", desc: "Signed brightness offset: y = clip(x + offset, 0, 255).", params: ["offset"] },
      { id: "solarize", name: "Solarize", icon: "spark", desc: "Lab 3 bonus: complement only dark (< T) or bright (> T) pixels.", params: ["threshold", "solar_mode"] },
    ],
  },
  {
    title: "3. Histogram & Blending",
    ops: [
      { id: "hist_stretch", name: "Stretch", icon: "hist", desc: "Expand [I_min, I_max] across full [0, 255] contrast range.", params: [] },
      { id: "_load_second", name: "Load 2nd", icon: "upload2", desc: "Upload a 2nd image for Blending or Image Subtraction.", params: ["secondary_pick"] },
      { id: "blend_add", name: "Blend Add", icon: "blend", desc: "Direct pixel addition of Image 1 and Image 2 (clamped to 255).", params: ["secondary_pick"] },
      { id: "blend_weighted", name: "Weighted", icon: "blend", desc: "Weighted blend: alpha * Img1 + (1 - alpha) * Img2.", params: ["alpha", "secondary_pick"] },
      { id: "subtract_img", name: "Subtract", icon: "minus", desc: "Lab 4 bonus: detect differences via |I1 - I2| or max(I1 - I2, 0).", params: ["sub_mode", "secondary_pick"] },
    ],
  },
  {
    title: "4. Neighborhood Ops",
    ops: [
      { id: "mean_filter", name: "Mean", icon: "grid", desc: "Replace each pixel with the mean of its k x k neighborhood.", params: ["filter_size", "zero_padding"] },
      { id: "median_filter", name: "Median", icon: "spark", desc: "Replace each pixel with its neighborhood median (preserves edges).", params: ["filter_size", "zero_padding"] },
      { id: "min_filter", name: "Min", icon: "minus", desc: "Minimum neighborhood value — removes white Salt noise.", params: ["filter_size", "zero_padding"] },
      { id: "max_filter", name: "Max", icon: "plus", desc: "Maximum neighborhood value — removes black Pepper noise.", params: ["filter_size", "zero_padding"] },
    ],
  },
  {
    title: "5. Spatial Filtering",
    ops: [
      { id: "average_smooth", name: "Average", icon: "blur", desc: "2D convolution with normalized k x k box kernel (1/k^2).", params: ["spatial_size"] },
      { id: "gaussian_smooth", name: "Gaussian", icon: "blur", desc: "2D convolution with normalized Gaussian bell kernel G(x, y).", params: ["spatial_size", "sigma"] },
      { id: "convolve_sharpen", name: "Sharpen", icon: "spark", desc: "3x3 sharpening convolution kernel [0,-1,0; -1,5,-1; 0,-1,0].", params: [] },
      { id: "convolve_edge", name: "Laplacian", icon: "edge", desc: "3x3 Laplacian edge convolution kernel.", params: [] },
      { id: "convolve_emboss", name: "Emboss", icon: "morph", desc: "3x3 directional emboss convolution kernel.", params: [] },
      { id: "convolve_custom", name: "Custom 3x3", icon: "grid", desc: "Apply any custom odd square kernel via 2D convolution.", params: ["kernel_text"] },
    ],
  },
  {
    title: "6. Image Restoration",
    ops: [
      { id: "salt_pepper_noise", name: "Add S&P", icon: "noise", desc: "Corrupt pixels randomly with white Salt (255) & black Pepper (0).", params: ["noise_ratio", "seed"] },
      { id: "remove_salt_pepper", name: "Restore S&P", icon: "spark", desc: "Restore Salt & Pepper corrupted images using Median filter + track SNR.", params: ["med_size"] },
    ],
  },
  {
    title: "7. Morphology",
    ops: [
      { id: "morph_dilation", name: "Dilation", icon: "morph", desc: "Expand bright foreground regions using structuring element SE.", params: ["se_size", "se_shape", "binarize_first"] },
      { id: "morph_erosion", name: "Erosion", icon: "morph", desc: "Shrink bright regions and remove isolated bright dots.", params: ["se_size", "se_shape", "binarize_first"] },
      { id: "morph_opening", name: "Opening", icon: "morph", desc: "Erosion -> Dilation: removes small white spots while keeping shape size.", params: ["se_size", "se_shape", "binarize_first"] },
      { id: "morph_closing", name: "Closing", icon: "morph", desc: "Dilation -> Erosion: fills small dark holes inside bright objects.", params: ["se_size", "se_shape", "binarize_first"] },
    ],
  },
  {
    title: "8. Segmentation & Dither",
    ops: [
      { id: "otsu_thresh", name: "Otsu", icon: "seg", desc: "Automatically find optimal threshold T maximizing inter-class variance.", params: [] },
      { id: "floyd_steinberg", name: "Floyd-Stein", icon: "dither", desc: "Error-diffusion dithering (7/16, 3/16, 5/16, 1/16) preserving tones.", params: ["levels", "gray_first"] },
      { id: "canny_edges", name: "Canny Edge", icon: "edge", desc: "Lab 9 5-stage detector: Gauss -> Sobel -> NMS -> DoubleThresh -> Hysteresis.", params: ["auto_thresh", "t_low", "t_high"] },
    ],
  },
];

const OP_LOOKUP = {};
CATEGORIES.forEach((cat) => cat.ops.forEach((o) => (OP_LOOKUP[o.id] = o)));
const RUNNABLE_OPS = CATEGORIES.flatMap((c) => c.ops).filter((o) => !o.id.startsWith("_"));

const FORMULA_INFO = {
  gray_avg: { eq: "G = (R + G + B) / 3", tip: "Cast uint8 channels to int/float before summing to avoid overflow wrap-around." },
  gray_weighted: { eq: "G = 0.30R + 0.59G + 0.11B", tip: "Matches human eye luminance sensitivity (strongest to green)." },
  binary_manual: { eq: "y = 255 if x ≥ T else 0", tip: "Manual thresholding separates bright foreground from dark background." },
  red_channel: { eq: "R = I[:, :, 0]", tip: "Isolates the Red plane while zeroing Green and Blue in True RGB mode." },
  green_channel: { eq: "G = I[:, :, 1]", tip: "Isolates the Green plane, which carries the highest visual luminance." },
  blue_channel: { eq: "B = I[:, :, 2]", tip: "Isolates the Blue plane." },
  rgb_all_channels: { eq: "I → [Orig, R, G, B]", tip: "Compares how each primary color contributes to the full RGB scene." },
  point_add: { eq: "y = clip(x + C, 0, 255)", tip: "Adds constant C uniformly to brighten the image without wrapping." },
  point_subtract: { eq: "y = clip(x - C, 0, 255)", tip: "Subtracts constant C uniformly and clamps negatives to 0." },
  point_multiply: { eq: "y = clip(x × C, 0, 255)", tip: "Scales intensities multiplicatively; boosts brightness and contrast." },
  point_divide: { eq: "y = clip(x / C, 0, 255)", tip: "Compresses intensity range to darken the image." },
  complement: { eq: "y = 255 - x", tip: "Photographic negative; flips dark details into bright intensities." },
  brightness: { eq: "y = clip(x + Δ, 0, 255)", tip: "Positive Δ brightens; negative Δ darkens pixel-by-pixel." },
  solarize: { eq: "y = 255 - x (if x < T or x > T)", tip: "Selectively inverts dark or bright pixels around threshold T." },
  hist_stretch: { eq: "I_new = (I - I_min) × 255 / (I_max - I_min)", tip: "Expands narrow histograms across full [0, 255] range to boost contrast." },
  blend_add: { eq: "y = clip(I1 + I2, 0, 255)", tip: "Resizes Image 2 to match Image 1, then adds pixel values." },
  blend_weighted: { eq: "y = α·I1 + (1 - α)·I2", tip: "Smooth cross-fade controlled by weight α ∈ [0, 1]." },
  subtract_img: { eq: "y = |I1 - I2| or max(I1 - I2, 0)", tip: "Highlights differences/motion between two aligned scenes." },
  mean_filter: { eq: "y = mean(k×k window)", tip: "Reduces random noise, but blurs sharp edges." },
  median_filter: { eq: "y = median(k×k window)", tip: "Best filter for Salt & Pepper noise; rejects 0/255 outliers while keeping edges." },
  min_filter: { eq: "y = min(k×k window)", tip: "Removes bright Salt (255) noise dots." },
  max_filter: { eq: "y = max(k×k window)", tip: "Removes dark Pepper (0) noise dots." },
  average_smooth: { eq: "I * (1/k²)·1_{k×k}", tip: "Box convolution; larger kernel k gives stronger uniform blur." },
  gaussian_smooth: { eq: "G(x,y) = (1/2πσ²) exp(-(x²+y²)/2σ²)", tip: "Weighted bell smoothing; smoother blur than Box without blocky artifacts." },
  convolve_sharpen: { eq: "I * Sharpen_3×3", tip: "Boosts center weight relative to neighbors to accentuate edges." },
  convolve_edge: { eq: "I * Laplacian_3×3", tip: "Second-derivative isotropic filter highlighting rapid intensity transitions." },
  convolve_emboss: { eq: "I * Emboss_3×3", tip: "Directional gradient filter giving a 3D stamped relief effect." },
  convolve_custom: { eq: "O[i,j] = ΣΣ P[i+u, j+v] · K[u, v]", tip: "General 2D spatial convolution with zero-padding." },
  salt_pepper_noise: { eq: "P(255)=r/2, P(0)=r/2", tip: "Simulates impulse sensor/transmission bit errors (white & black spikes)." },
  remove_salt_pepper: { eq: "Median_k×k + SNR Evaluation", tip: "Restores corrupted pixels; watch SNR (dB) jump vs noisy image." },
  morph_dilation: { eq: "A ⊕ B (local max over SE)", tip: "Expands bright foreground shapes and bridges small gaps." },
  morph_erosion: { eq: "A ⊖ B (local min over SE)", tip: "Shrinks bright shapes and eliminates tiny isolated speckles." },
  morph_opening: { eq: "A ∘ B = (A ⊖ B) ⊕ B", tip: "Erosion then Dilation: removes small white spots while preserving object size." },
  morph_closing: { eq: "A • B = (A ⊕ B) ⊖ B", tip: "Dilation then Erosion: fills small dark holes inside bright objects." },
  otsu_thresh: { eq: "T* = argmax σ_B²(T)", tip: "Finds automatic threshold maximizing separation between dark & bright classes." },
  floyd_steinberg: { eq: "e = x_old - x_new → [7/16, 3/16, 5/16, 1/16]", tip: "Diffuses quantization error to neighbors so B&W output preserves tonal shading." },
  canny_edges: { eq: "Gauss → Sobel → NMS → DoubleThresh → Hysteresis", tip: "Lab 9 5-stage detector yielding thin, connected 1-px edges." },
};

const state = {
  referenceB64: null,
  secondB64: null,
  stack: [], // [{ b64, label, opId, meta }]
  redoStack: [],
  chainMode: true,
  viewMode: "split",
  histMode: "single",
  zoom: 1,
  activeOpId: null,
  cameraStream: null,
  capturedB64: null,
  countdownTimer: null,
  pixelCache: { origCtx: null, outCtx: null, origW: 0, origH: 0, outW: 0, outH: 0 },
  params: {
    threshold: 128,
    true_color: true,
    constant: 60,
    factor: 1.6,
    divisor: 2.0,
    offset: 45,
    solar_mode: "dark",
    alpha: 0.6,
    sub_mode: "abs",
    filter_size: 3,
    zero_padding: true,
    spatial_size: 5,
    sigma: 1.5,
    kernel_text: "0,-1,0; -1,5,-1; 0,-1,0",
    noise_ratio: 0.15,
    seed: 42,
    med_size: 3,
    se_size: 5,
    se_shape: "square",
    binarize_first: false,
    levels: 2,
    gray_first: true,
    auto_thresh: true,
    t_low: 35,
    t_high: 90,
  },
  debounceTimer: null,
  requestCounter: 0,
};

// ---------------- Ambient Background Particles ----------------
(function initParticles() {
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas.getContext("2d");
  const dots = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();
  for (let i = 0; i < 48; i++) {
    dots.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
    });
  }
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = document.body.getAttribute("data-theme") === "light";
    ctx.fillStyle = isLight ? "rgba(30, 58, 138, 0.16)" : "rgba(212, 175, 55, 0.25)";
    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
      d.x = (d.x + d.vx + canvas.width) % canvas.width;
      d.y = (d.y + d.vy + canvas.height) % canvas.height;
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

// ---------------- Helpers & Toast ----------------
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove("show"), 2600);
}

function setLoading(flag) {
  document.getElementById("loader").style.display = flag ? "flex" : "none";
}

// ---------------- Build Left Filter Library ----------------
function buildFilterLibrary() {
  const container = document.getElementById("filter-library");
  container.innerHTML = CATEGORIES.map((cat) => {
    const btns = cat.ops
      .map(
        (op) => `
      <button class="op-btn" data-op="${op.id}" data-name="${op.name.toLowerCase()} ${cat.title.toLowerCase()}">
        ${ICONS[op.icon] || ICONS.spark}
        <span>${op.name}</span>
      </button>`
      )
      .join("");
    return `
      <section class="cat-block">
        <div class="cat-header">
          <span>${cat.title}</span>
          <span class="cat-badge">${cat.ops.length}</span>
        </div>
        <div class="op-grid">${btns}</div>
      </section>`;
  }).join("");

  container.querySelectorAll(".op-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opId = btn.getAttribute("data-op");
      if (opId === "_load_second") {
        document.getElementById("secondary-upload").click();
        return;
      }
      selectAndRunOp(opId, false);
    });
  });
}

// ---------------- Image Loading ----------------
async function loadBaseFromDataUrl(dataUrl, label) {
  setLoading(true);
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image_b64: dataUrl, max_dim: 1000 }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Failed to load image.");
    applyLoadedImage(data, label);
  } catch (err) {
    showToast(err.message);
  } finally {
    setLoading(false);
  }
}

async function loadSample(sampleKey, label) {
  if (!sampleKey) return;
  setLoading(true);
  try {
    const res = await fetch(`/api/sample/${encodeURIComponent(sampleKey)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Failed to load sample.");
    applyLoadedImage(data, label);
  } catch (err) {
    showToast(err.message);
  } finally {
    setLoading(false);
  }
}

function applyLoadedImage(data, label) {
  state.referenceB64 = data.image_b64;
  state.stack = [{ b64: data.image_b64, label, opId: null, meta: data }];
  state.redoStack = [];
  state.activeOpId = null;

  document.getElementById("dropzone").classList.add("hidden");
  document.getElementById("mirror-stage").classList.add("has-image");
  updateActiveButtonHighlight(null);
  renderInspectorParams(null);
  renderCurrentView();
  showToast(`Loaded: ${label}`);
}

// ---------------- Running Operations ----------------
async function ensureDefaultSecondImage() {
  if (state.secondB64) return true;
  const res = await fetch("/api/sample/coffee");
  if (!res.ok) return false;
  const data = await res.json();
  state.secondB64 = data.image_b64;
  showToast("Auto-loaded Coffee (RGB) as 2nd image");
  return true;
}

function getEffectiveParams(opId) {
  const p = { ...state.params };
  if (opId === "average_smooth" || opId === "gaussian_smooth") {
    p.filter_size = state.params.spatial_size;
  } else if (opId === "remove_salt_pepper") {
    p.filter_size = state.params.med_size;
  }
  return p;
}

async function selectAndRunOp(opId, isLiveSliderUpdate) {
  if (state.stack.length === 0) {
    showToast("Upload an image or pick a Lab Sample first!");
    return;
  }

  const opInfo = OP_LOOKUP[opId];
  if (!opInfo) return;

  if (!isLiveSliderUpdate) {
    state.activeOpId = opId;
    updateActiveButtonHighlight(opId);
    renderInspectorParams(opInfo);
  }

  if (["blend_add", "blend_weighted", "subtract_img"].includes(opId)) {
    await ensureDefaultSecondImage();
  }

  const replacingTop = state.chainMode && isLiveSliderUpdate && state.stack.length > 1 && state.stack[state.stack.length - 1].opId === opId;
  let baseEntry;
  if (state.chainMode) {
    baseEntry = replacingTop ? state.stack[state.stack.length - 2] : state.stack[state.stack.length - 1];
  } else {
    baseEntry = state.stack[0];
  }

  const reqId = ++state.requestCounter;
  setLoading(true);

  try {
    const res = await fetch("/api/process", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        operation: opId,
        image1_b64: baseEntry.b64,
        image2_b64: state.secondB64,
        reference_b64: state.referenceB64,
        params: getEffectiveParams(opId),
      }),
    });
    const data = await res.json();
    if (reqId !== state.requestCounter) return;
    if (!res.ok) throw new Error(data.detail || "Operation failed.");

    const entry = { b64: data.result_b64, label: data.label, opId, meta: data };
    if (state.chainMode) {
      if (replacingTop) {
        state.stack[state.stack.length - 1] = entry;
      } else {
        state.stack.push(entry);
        state.redoStack = [];
      }
    } else {
      state.stack = [state.stack[0], entry];
      state.redoStack = [];
    }
    renderCurrentView();
  } catch (err) {
    if (reqId === state.requestCounter) showToast(err.message);
  } finally {
    if (reqId === state.requestCounter) setLoading(false);
  }
}

function scheduleLiveUpdate() {
  if (!state.activeOpId || state.stack.length === 0) return;
  clearTimeout(state.debounceTimer);
  state.debounceTimer = setTimeout(() => {
    selectAndRunOp(state.activeOpId, true);
  }, 110);
}

// ---------------- Rendering Viewport, Pipeline & Metrics ----------------
function renderCurrentView() {
  if (state.stack.length === 0) return;
  const orig = state.stack[0];
  const curr = state.stack[state.stack.length - 1];
  const hasFilter = state.stack.length > 1;

  const compareBox = document.getElementById("compare-box");
  const sideBox = document.getElementById("side-box");
  const quadBox = document.getElementById("quad-box");
  const splitLine = document.getElementById("split-line");
  const tagBefore = document.getElementById("tag-before");
  const tagAfter = document.getElementById("tag-after");

  document.getElementById("img-orig").src = orig.b64;
  document.getElementById("img-filtered").src = curr.b64;
  document.getElementById("side-orig").src = orig.b64;
  document.getElementById("side-out").src = curr.b64;
  document.getElementById("side-out-title").textContent = hasFilter ? curr.label : "Processed Output";

  const panels = curr.meta.extra_panels;
  if (panels && panels.length === 4 && state.viewMode !== "side") {
    compareBox.style.display = "none";
    sideBox.style.display = "none";
    quadBox.style.display = "grid";
    panels.forEach((p, idx) => {
      document.getElementById(`quad-t${idx}`).textContent = p.title;
      document.getElementById(`quad-i${idx}`).src = p.b64;
    });
  } else if (state.viewMode === "side") {
    compareBox.style.display = "none";
    quadBox.style.display = "none";
    sideBox.style.display = "grid";
  } else {
    sideBox.style.display = "none";
    quadBox.style.display = "none";
    compareBox.style.display = "flex";
    const imgFiltered = document.getElementById("img-filtered");
    if (state.viewMode === "output" || !hasFilter) {
      splitLine.classList.add("hidden");
      tagBefore.classList.add("hidden");
      tagAfter.classList.toggle("hidden", !hasFilter);
      imgFiltered.style.clipPath = "inset(0 0 0 0)";
    } else {
      splitLine.classList.remove("hidden");
      tagBefore.classList.remove("hidden");
      tagAfter.classList.remove("hidden");
      const leftPct = parseFloat(splitLine.style.left || "50");
      imgFiltered.style.clipPath = `inset(0 0 0 ${leftPct}%)`;
    }
  }

  applyZoomLayout();
  refreshPixelCache(orig.b64, curr.b64);

  // Pipeline chips
  const strip = document.getElementById("pipeline-strip");
  strip.innerHTML = state.stack
    .map((item, idx) => {
      const cls = idx === state.stack.length - 1 ? "pipe-chip latest" : "pipe-chip";
      const arrow = idx < state.stack.length - 1 ? `<span class="pipe-arrow">→</span>` : "";
      return `<span class="${cls}">${item.label}</span>${arrow}`;
    })
    .join("");
  strip.scrollLeft = strip.scrollWidth;

  // Metrics
  const m = curr.meta;
  document.getElementById("m-shape").textContent = `${m.shape[1]} × ${m.shape[0]}`;
  document.getElementById("m-type").textContent = m.img_type;
  document.getElementById("m-snr").textContent = m.snr_text || "Exact (∞)";
  if (m.otsu_t !== null && m.otsu_t !== undefined) {
    document.getElementById("m-extra-lbl").textContent = "Otsu T";
    document.getElementById("m-extra-val").textContent = m.otsu_t.toFixed(2);
  } else {
    document.getElementById("m-extra-lbl").textContent = "Time";
    document.getElementById("m-extra-val").textContent = m.elapsed_ms !== undefined ? `${m.elapsed_ms} ms` : "0 ms";
  }

  document.getElementById("active-op-badge").textContent = hasFilter ? "Active" : "Base";
  updateStepNavIndicator();
  renderKernelPreview(m.kernel_preview || null);
  drawHistogram(m.hist, m.otsu_t, m.input_hist || orig.meta.hist);
}

function applyZoomLayout() {
  const stage = document.getElementById("mirror-stage");
  const compareBox = document.getElementById("compare-box");
  const sideBox = document.getElementById("side-box");
  const quadBox = document.getElementById("quad-box");
  const z = state.zoom;
  stage.classList.toggle("zoomed", z > 1);
  const dim = `${z * 100}%`;
  compareBox.style.width = dim;
  compareBox.style.height = dim;
  sideBox.style.width = dim;
  sideBox.style.height = dim;
  quadBox.style.width = dim;
  quadBox.style.height = dim;
}

function refreshPixelCache(origB64, outB64) {
  const loadCtx = (b64, keyCtx, keyW, keyH) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      state.pixelCache[keyCtx] = ctx;
      state.pixelCache[keyW] = img.naturalWidth;
      state.pixelCache[keyH] = img.naturalHeight;
    };
    img.src = b64;
  };
  loadCtx(origB64, "origCtx", "origW", "origH");
  loadCtx(outB64, "outCtx", "outW", "outH");
}

function renderKernelPreview(kp) {
  const box = document.getElementById("kernel-box");
  const title = document.getElementById("kernel-title");
  const grid = document.getElementById("kernel-grid");
  if (!kp || !kp.rows || kp.rows.length === 0) {
    box.classList.add("hidden");
    grid.innerHTML = "";
    return;
  }
  title.textContent = kp.title || "Kernel Matrix";
  const cols = kp.rows[0].length;
  grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
  grid.innerHTML = kp.rows
    .flat()
    .map((val) => `<div class="kernel-cell">${val}</div>`)
    .join("");
  box.classList.remove("hidden");
}

function updateStepNavIndicator() {
  const idxBadge = document.getElementById("step-index-badge");
  const nameBadge = document.getElementById("step-name-badge");
  const total = RUNNABLE_OPS.length;
  if (!state.activeOpId) {
    idxBadge.textContent = `00 / ${total}`;
    nameBadge.textContent = state.stack.length > 0 ? "Original Image — Click ▶ for Next Filter" : "Ready — Upload or Capture Image";
    return;
  }
  const idx = RUNNABLE_OPS.findIndex((o) => o.id === state.activeOpId);
  const num = String(idx + 1).padStart(2, "0");
  idxBadge.textContent = `${num} / ${total}`;
  nameBadge.textContent = OP_LOOKUP[state.activeOpId]?.name || state.activeOpId;
}

function stepBack() {
  if (state.stack.length <= 1) {
    showToast("Already at original image");
    return;
  }
  const removed = state.stack.pop();
  state.redoStack.push(removed);
  const top = state.stack[state.stack.length - 1];
  state.activeOpId = top.opId;
  updateActiveButtonHighlight(top.opId);
  renderInspectorParams(top.opId ? OP_LOOKUP[top.opId] : null);
  renderCurrentView();
}

function stepRedo() {
  if (state.redoStack.length === 0) {
    showToast("Nothing to redo");
    return;
  }
  const restored = state.redoStack.pop();
  state.stack.push(restored);
  state.activeOpId = restored.opId;
  updateActiveButtonHighlight(restored.opId);
  renderInspectorParams(restored.opId ? OP_LOOKUP[restored.opId] : null);
  renderCurrentView();
}

async function stepNextFilter() {
  if (state.stack.length === 0) {
    showToast("Upload an image, open camera, or load a sample first!");
    return;
  }
  const currIdx = state.activeOpId ? RUNNABLE_OPS.findIndex((o) => o.id === state.activeOpId) : -1;
  let nextIdx = (currIdx + 1) % RUNNABLE_OPS.length;

  const currTop = state.stack[state.stack.length - 1];
  if (state.chainMode && currTop.meta.img_type !== "RGB") {
    let guard = 0;
    while (guard < RUNNABLE_OPS.length && ["red_channel", "green_channel", "blue_channel", "rgb_all_channels"].includes(RUNNABLE_OPS[nextIdx].id)) {
      nextIdx = (nextIdx + 1) % RUNNABLE_OPS.length;
      guard++;
    }
  }
  await selectAndRunOp(RUNNABLE_OPS[nextIdx].id, false);
}

// ---------------- Camera Studio ----------------
function stopCameraStream() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((t) => t.stop());
    state.cameraStream = null;
  }
  const video = document.getElementById("camera-video");
  video.srcObject = null;
}

function resetCameraUI() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
  state.capturedB64 = null;
  document.getElementById("camera-video").classList.remove("hidden");
  document.getElementById("camera-snapshot").classList.add("hidden");
  document.getElementById("camera-countdown").classList.add("hidden");
  const capBtn = document.getElementById("btn-camera-capture");
  capBtn.classList.remove("hidden");
  capBtn.disabled = false;
  document.getElementById("btn-camera-retake").classList.add("hidden");
  document.getElementById("btn-camera-use").classList.add("hidden");
}

async function openCameraModal() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Camera API is not supported in this browser.");
    return;
  }
  const modal = document.getElementById("camera-modal");
  resetCameraUI();
  modal.classList.remove("hidden");

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false,
    });
    state.cameraStream = stream;
    const video = document.getElementById("camera-video");
    video.srcObject = stream;
    video.classList.toggle("mirrored", document.getElementById("camera-mirror").checked);
  } catch (err) {
    closeCameraModal();
    showToast("Could not access camera: " + (err.message || "Permission denied"));
  }
}

function closeCameraModal() {
  stopCameraStream();
  document.getElementById("camera-modal").classList.add("hidden");
  resetCameraUI();
}

function snapFrameFromVideo() {
  const video = document.getElementById("camera-video");
  if (!video.videoWidth || !video.videoHeight) {
    showToast("Camera is still initializing, try again.");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  if (document.getElementById("camera-mirror").checked) {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  state.capturedB64 = canvas.toDataURL("image/png");
  const snapImg = document.getElementById("camera-snapshot");
  snapImg.src = state.capturedB64;
  snapImg.classList.remove("hidden");
  video.classList.add("hidden");

  document.getElementById("btn-camera-capture").classList.add("hidden");
  document.getElementById("btn-camera-retake").classList.remove("hidden");
  document.getElementById("btn-camera-use").classList.remove("hidden");
}

function handleCameraCaptureClick() {
  const useTimer = document.getElementById("camera-timer").checked;
  if (!useTimer) {
    snapFrameFromVideo();
    return;
  }
  const capBtn = document.getElementById("btn-camera-capture");
  capBtn.disabled = true;
  const cd = document.getElementById("camera-countdown");
  let count = 3;
  cd.textContent = count;
  cd.classList.remove("hidden");
  state.countdownTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      cd.textContent = count;
    } else {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
      cd.classList.add("hidden");
      capBtn.disabled = false;
      snapFrameFromVideo();
    }
  }, 1000);
}

async function useCapturedPhoto() {
  if (!state.capturedB64) return;
  const photoB64 = state.capturedB64;
  const pendingOpId = state.activeOpId;
  closeCameraModal();
  await loadBaseFromDataUrl(photoB64, "Camera Capture");
  if (pendingOpId && state.stack.length > 0) {
    await selectAndRunOp(pendingOpId, false);
  }
}

function _drawHistRegion(ctx, hist, x0, regionW, h, barColor, otsuT, headerLabel) {
  if (!hist) return;
  const padTop = 16;
  const plotH = h - padTop - 4;
  ctx.save();
  ctx.font = "bold 9px Segoe UI, sans-serif";
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--text-muted").trim() || "#94a3b8";
  if (headerLabel) ctx.fillText(headerLabel, x0 + 4, 11);

  if (hist.mode === "gray") {
    const bins = hist.gray;
    const maxVal = Math.max(1, ...bins);
    ctx.fillStyle = barColor;
    const bw = regionW / 256;
    for (let i = 0; i < 256; i++) {
      const bh = (bins[i] / maxVal) * plotH;
      ctx.fillRect(x0 + i * bw, h - bh, Math.max(0.8, bw), bh);
    }
  } else {
    const channels = [
      { bins: hist.r, color: "#ef4444" },
      { bins: hist.g, color: "#22c55e" },
      { bins: hist.b, color: "#38bdf8" },
    ];
    const maxVal = Math.max(1, ...hist.r, ...hist.g, ...hist.b);
    for (const ch of channels) {
      ctx.beginPath();
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 256; i++) {
        const x = x0 + (i / 255) * regionW;
        const y = h - 3 - (ch.bins[i] / maxVal) * plotH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  if (otsuT !== null && otsuT !== undefined) {
    const tx = x0 + (otsuT / 255) * regionW;
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(tx, padTop);
    ctx.lineTo(tx, h);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHistogram(hist, otsuT, inputHist) {
  const canvas = document.getElementById("hist-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isLight = document.body.getAttribute("data-theme") === "light";
  const lbl = document.getElementById("hist-mode-lbl");
  const outColor = isLight ? "#1e3a8a" : "#d4af37";
  const inColor = isLight ? "#0284c7" : "#38bdf8";

  if (state.histMode === "dual" && inputHist) {
    lbl.textContent = otsuT != null ? `Before vs After • T=${otsuT}` : "Before vs After";
    const halfW = Math.floor(w / 2) - 5;
    _drawHistRegion(ctx, inputHist, 0, halfW, h, inColor, otsuT, "BEFORE");
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2, 4);
    ctx.lineTo(w / 2, h - 4);
    ctx.stroke();
    ctx.restore();
    _drawHistRegion(ctx, hist, w / 2 + 5, halfW, h, outColor, null, "AFTER");
  } else {
    lbl.textContent = otsuT != null ? `T = ${otsuT}` : hist.mode === "gray" ? "Grayscale (256)" : "RGB Channels";
    _drawHistRegion(ctx, hist, 0, w, h, outColor, otsuT, null);
  }
}

// ---------------- Dynamic Right Inspector Controls ----------------
function updateActiveButtonHighlight(opId) {
  document.querySelectorAll(".op-btn").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-op") === opId);
  });
}

function makeSlider(label, key, min, max, step, fmt = (v) => v) {
  const wrap = document.createElement("div");
  wrap.className = "param-row";
  wrap.innerHTML = `
    <div class="param-head"><span>${label}</span><span class="val">${fmt(state.params[key])}</span></div>
    <input type="range" class="studio-slider" min="${min}" max="${max}" step="${step}" value="${state.params[key]}" />`;
  const slider = wrap.querySelector("input");
  const valSpan = wrap.querySelector(".val");
  slider.addEventListener("input", () => {
    state.params[key] = parseFloat(slider.value);
    valSpan.textContent = fmt(state.params[key]);
    scheduleLiveUpdate();
  });
  return wrap;
}

function makeChips(label, key, options, isNumber = false) {
  const wrap = document.createElement("div");
  wrap.className = "param-row";
  wrap.innerHTML = `<div class="param-head"><span>${label}</span></div><div class="chip-group"></div>`;
  const group = wrap.querySelector(".chip-group");
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mini-chip ${state.params[key] == opt.val ? "active" : ""}`;
    btn.textContent = opt.lbl;
    btn.addEventListener("click", () => {
      state.params[key] = isNumber ? Number(opt.val) : opt.val;
      group.querySelectorAll(".mini-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      scheduleLiveUpdate();
    });
    group.appendChild(btn);
  });
  return wrap;
}

function makeCheckbox(label, key) {
  const lbl = document.createElement("label");
  lbl.className = "check-row";
  lbl.innerHTML = `<input type="checkbox" ${state.params[key] ? "checked" : ""} /> <span>${label}</span>`;
  const cb = lbl.querySelector("input");
  cb.addEventListener("change", () => {
    state.params[key] = cb.checked;
    scheduleLiveUpdate();
  });
  return lbl;
}

function renderInspectorParams(opInfo) {
  const titleEl = document.getElementById("insp-title");
  const descEl = document.getElementById("insp-desc");
  const formulaBox = document.getElementById("formula-box");
  const formulaEq = document.getElementById("insp-formula");
  const formulaTip = document.getElementById("insp-tip");
  const box = document.getElementById("dynamic-params");
  box.innerHTML = "";

  if (!opInfo) {
    titleEl.textContent = "Select a Technique";
    descEl.textContent = "Upload an image or load a sample, then click any filter on the left to process and inspect it.";
    formulaBox.classList.add("hidden");
    renderKernelPreview(null);
    return;
  }

  titleEl.textContent = opInfo.name;
  descEl.textContent = opInfo.desc;
  const finfo = FORMULA_INFO[opInfo.id];
  if (finfo) {
    formulaEq.textContent = finfo.eq;
    formulaTip.textContent = finfo.tip;
    formulaBox.classList.remove("hidden");
  } else {
    formulaBox.classList.add("hidden");
  }

  for (const p of opInfo.params) {
    if (p === "constant") box.appendChild(makeSlider("Constant (C)", "constant", 0, 255, 1));
    else if (p === "factor") box.appendChild(makeSlider("Factor", "factor", 0.2, 5.0, 0.1, (v) => v.toFixed(1)));
    else if (p === "divisor") box.appendChild(makeSlider("Divisor", "divisor", 0.5, 10.0, 0.1, (v) => v.toFixed(1)));
    else if (p === "offset") box.appendChild(makeSlider("Brightness Offset", "offset", -255, 255, 1, (v) => (v > 0 ? `+${v}` : v)));
    else if (p === "threshold") box.appendChild(makeSlider("Threshold (T)", "threshold", 0, 255, 1));
    else if (p === "true_color") box.appendChild(makeCheckbox("Display in True RGB Color", "true_color"));
    else if (p === "solar_mode") {
      box.appendChild(makeChips("Complement Region", "solar_mode", [{ val: "dark", lbl: "Dark (< T)" }, { val: "bright", lbl: "Bright (> T)" }]));
    } else if (p === "alpha") box.appendChild(makeSlider("Blend Weight α (Img 1)", "alpha", 0.0, 1.0, 0.05, (v) => v.toFixed(2)));
    else if (p === "sub_mode") {
      box.appendChild(makeChips("Subtraction Mode", "sub_mode", [{ val: "abs", lbl: "|I1 - I2|" }, { val: "clipped", lbl: "max(I1-I2, 0)" }]));
    } else if (p === "secondary_pick") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-pill";
      btn.style.width = "100%";
      btn.textContent = state.secondB64 ? "Change 2nd Image" : "Upload 2nd Image";
      btn.addEventListener("click", () => document.getElementById("secondary-upload").click());
      box.appendChild(btn);
    } else if (p === "filter_size") {
      box.appendChild(makeChips("Neighborhood Size", "filter_size", [3, 5, 7, 9].map((n) => ({ val: n, lbl: `${n}×${n}` })), true));
    } else if (p === "zero_padding") {
      box.appendChild(makeCheckbox("Zero Padding (Preserve Size)", "zero_padding"));
    } else if (p === "spatial_size") {
      box.appendChild(makeChips("Kernel Size", "spatial_size", [3, 5, 7, 11, 15].map((n) => ({ val: n, lbl: `${n}×${n}` })), true));
    } else if (p === "sigma") {
      box.appendChild(makeSlider("Gaussian Sigma (σ)", "sigma", 0.5, 5.0, 0.1, (v) => v.toFixed(1)));
    } else if (p === "kernel_text") {
      const wrap = document.createElement("div");
      wrap.className = "param-row";
      wrap.innerHTML = `<div class="param-head"><span>3×3 Kernel (rows by ;)</span></div><input type="text" class="kernel-input" value="${state.params.kernel_text}" />`;
      const inp = wrap.querySelector("input");
      const applyBtn = document.createElement("button");
      applyBtn.type = "button";
      applyBtn.className = "btn-pill primary";
      applyBtn.style.marginTop = "4px";
      applyBtn.textContent = "Apply Kernel";
      applyBtn.addEventListener("click", () => {
        state.params.kernel_text = inp.value;
        scheduleLiveUpdate();
      });
      wrap.appendChild(applyBtn);
      box.appendChild(wrap);
    } else if (p === "noise_ratio") {
      box.appendChild(makeSlider("Noise Ratio", "noise_ratio", 0.02, 0.5, 0.01, (v) => `${Math.round(v * 100)}%`));
    } else if (p === "med_size") {
      box.appendChild(makeChips("Median Filter Size", "med_size", [3, 5, 7].map((n) => ({ val: n, lbl: `${n}×${n}` })), true));
    } else if (p === "se_size") {
      box.appendChild(makeChips("SE Size", "se_size", [3, 5, 7, 9, 11].map((n) => ({ val: n, lbl: `${n}×${n}` })), true));
    } else if (p === "se_shape") {
      box.appendChild(makeChips("SE Shape", "se_shape", [{ val: "square", lbl: "Square" }, { val: "disk", lbl: "Disk" }, { val: "cross", lbl: "Cross" }]));
    } else if (p === "binarize_first") {
      box.appendChild(makeCheckbox("Otsu Binarize Before Morphology", "binarize_first"));
    } else if (p === "levels") {
      box.appendChild(makeChips("Quantization Levels", "levels", [{ val: 2, lbl: "2 (Binary)" }, { val: 4, lbl: "4" }, { val: 8, lbl: "8" }], true));
    } else if (p === "gray_first") {
      box.appendChild(makeCheckbox("Convert to Grayscale First", "gray_first"));
    } else if (p === "auto_thresh") {
      box.appendChild(makeCheckbox("Auto Thresholds (σ = 0.33)", "auto_thresh"));
    } else if (p === "t_low") {
      box.appendChild(makeSlider("Manual T_low", "t_low", 0, 200, 1));
    } else if (p === "t_high") {
      box.appendChild(makeSlider("Manual T_high", "t_high", 10, 255, 1));
    }
  }
}

// ---------------- Split Slider Dragging ----------------
(function initSplitSlider() {
  const compareBox = document.getElementById("compare-box");
  const splitLine = document.getElementById("split-line");
  const imgFiltered = document.getElementById("img-filtered");
  let dragging = false;

  function move(e) {
    if (!dragging) return;
    e.preventDefault();
    const rect = compareBox.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const pct = Math.max(0, Math.min(((clientX - rect.left) / rect.width) * 100, 100));
    splitLine.style.left = `${pct}%`;
    imgFiltered.style.clipPath = `inset(0 0 0 ${pct}%)`;
  }

  compareBox.addEventListener("mousedown", () => (dragging = true));
  compareBox.addEventListener("touchstart", () => (dragging = true));
  window.addEventListener("mouseup", () => (dragging = false));
  window.addEventListener("touchend", () => (dragging = false));
  window.addEventListener("mousemove", move);
  window.addEventListener("touchmove", move, { passive: false });
})();

// ---------------- Wire Up All Events ----------------
function bindEvents() {
  buildFilterLibrary();

  const fileInput = document.getElementById("primary-upload");
  const secondInput = document.getElementById("secondary-upload");

  document.getElementById("btn-upload-primary").addEventListener("click", () => fileInput.click());
  document.getElementById("btn-open-camera").addEventListener("click", openCameraModal);
  document.getElementById("btn-drop-upload").addEventListener("click", () => fileInput.click());
  document.getElementById("btn-drop-camera").addEventListener("click", openCameraModal);
  document.getElementById("btn-quick-chelsea").addEventListener("click", () => loadSample("chelsea", "Chelsea (RGB)"));
  document.getElementById("btn-quick-camera").addEventListener("click", () => loadSample("camera", "Camera (Gray)"));

  document.getElementById("btn-step-back").addEventListener("click", stepBack);
  document.getElementById("btn-step-next").addEventListener("click", stepNextFilter);
  document.getElementById("btn-redo").addEventListener("click", stepRedo);

  document.getElementById("btn-camera-close").addEventListener("click", closeCameraModal);
  document.getElementById("btn-camera-capture").addEventListener("click", handleCameraCaptureClick);
  document.getElementById("btn-camera-retake").addEventListener("click", () => {
    resetCameraUI();
    document.getElementById("camera-video").classList.toggle("mirrored", document.getElementById("camera-mirror").checked);
  });
  document.getElementById("btn-camera-use").addEventListener("click", useCapturedPhoto);
  document.getElementById("camera-mirror").addEventListener("change", (e) => {
    document.getElementById("camera-video").classList.toggle("mirrored", e.target.checked);
  });

  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (e.key === "Escape" && !document.getElementById("camera-modal").classList.contains("hidden")) {
      closeCameraModal();
    } else if (e.key === "ArrowRight") {
      stepNextFilter();
    } else if (e.key === "ArrowLeft") {
      stepBack();
    }
  });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => loadBaseFromDataUrl(reader.result, file.name);
    reader.readAsDataURL(file);
    fileInput.value = "";
  });

  secondInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.secondB64 = reader.result;
      showToast(`2nd Image Loaded: ${file.name}`);
      if (["blend_add", "blend_weighted", "subtract_img"].includes(state.activeOpId)) {
        scheduleLiveUpdate();
      }
    };
    reader.readAsDataURL(file);
    secondInput.value = "";
  });

  // Drag & Drop onto center stage
  const stage = document.getElementById("mirror-stage");
  stage.addEventListener("dragover", (e) => {
    e.preventDefault();
    stage.classList.add("drag-over");
  });
  stage.addEventListener("dragleave", () => stage.classList.remove("drag-over"));
  stage.addEventListener("drop", (e) => {
    e.preventDefault();
    stage.classList.remove("drag-over");
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => loadBaseFromDataUrl(reader.result, file.name);
    reader.readAsDataURL(file);
  });

  // Sample picker
  const sampleSel = document.getElementById("sample-select");
  sampleSel.addEventListener("change", () => {
    if (!sampleSel.value) return;
    const label = sampleSel.options[sampleSel.selectedIndex].text;
    loadSample(sampleSel.value, label);
    sampleSel.value = "";
  });

  // Search filter
  document.getElementById("filter-search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll(".cat-block").forEach((block) => {
      let visible = 0;
      block.querySelectorAll(".op-btn").forEach((btn) => {
        const match = !q || btn.getAttribute("data-name").includes(q);
        btn.classList.toggle("hidden-item", !match);
        if (match) visible++;
      });
      block.style.display = visible > 0 ? "flex" : "none";
    });
  });

  // Chain vs Single mode
  const btnChain = document.getElementById("mode-chain");
  const btnSingle = document.getElementById("mode-single");
  btnChain.addEventListener("click", () => {
    state.chainMode = true;
    btnChain.classList.add("active");
    btnSingle.classList.remove("active");
    showToast("Mode: Chain Filters");
  });
  btnSingle.addEventListener("click", () => {
    state.chainMode = false;
    btnSingle.classList.add("active");
    btnChain.classList.remove("active");
    showToast("Mode: Single Filter on Original");
  });

  // View mode switcher
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-view]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.viewMode = btn.getAttribute("data-view");
      renderCurrentView();
    });
  });

  // Zoom switcher
  document.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-zoom]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.zoom = Number(btn.getAttribute("data-zoom"));
      applyZoomLayout();
    });
  });

  // Dual Histogram mode switcher
  document.querySelectorAll("[data-hist]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hist]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.histMode = btn.getAttribute("data-hist");
      if (state.stack.length > 0) {
        const top = state.stack[state.stack.length - 1];
        const orig = state.stack[0];
        drawHistogram(top.meta.hist, top.meta.otsu_t, top.meta.input_hist || orig.meta.hist);
      }
    });
  });

  // Pixel Inspector on mouse hover
  const pixelBar = document.getElementById("pixel-readout");
  const inspectFromImg = (imgEl, clientX, clientY) => {
    if (!imgEl || !imgEl.naturalWidth || state.stack.length === 0) return;
    const rect = imgEl.getBoundingClientRect();
    const natW = imgEl.naturalWidth;
    const natH = imgEl.naturalHeight;
    const scale = Math.min(rect.width / natW, rect.height / natH);
    const drawW = natW * scale;
    const drawH = natH * scale;
    const offX = rect.left + (rect.width - drawW) / 2;
    const offY = rect.top + (rect.height - drawH) / 2;
    const px = Math.floor((clientX - offX) / scale);
    const py = Math.floor((clientY - offY) / scale);
    if (px < 0 || px >= natW || py < 0 || py >= natH) {
      pixelBar.innerHTML = `<span>Pixel Inspector: Move cursor over image to inspect (x, y) &amp; RGB values</span>`;
      return;
    }
    const { origCtx, outCtx, origW, origH, outW, outH } = state.pixelCache;
    let origStr = "—";
    let outStr = "—";
    if (origCtx && px < origW && py < origH) {
      const p = origCtx.getImageData(px, py, 1, 1).data;
      origStr = `(${p[0]}, ${p[1]}, ${p[2]})`;
    }
    if (outCtx && px < outW && py < outH) {
      const p = outCtx.getImageData(px, py, 1, 1).data;
      outStr = `(${p[0]}, ${p[1]}, ${p[2]})`;
    }
    pixelBar.innerHTML = `<span>Pixel <strong>(x=${px}, y=${py})</strong></span><span>Before: <strong>${origStr}</strong> &nbsp;→&nbsp; After: <strong>${outStr}</strong></span>`;
  };

  document.getElementById("compare-box").addEventListener("mousemove", (e) => {
    inspectFromImg(document.getElementById("img-filtered"), e.clientX, e.clientY);
  });
  document.getElementById("side-orig").addEventListener("mousemove", (e) => {
    inspectFromImg(document.getElementById("side-orig"), e.clientX, e.clientY);
  });
  document.getElementById("side-out").addEventListener("mousemove", (e) => {
    inspectFromImg(document.getElementById("side-out"), e.clientX, e.clientY);
  });

  // Undo / Reset / Download
  document.getElementById("btn-undo").addEventListener("click", stepBack);

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (state.stack.length === 0) return;
    state.stack = [state.stack[0]];
    state.redoStack = [];
    state.activeOpId = null;
    updateActiveButtonHighlight(null);
    renderInspectorParams(null);
    renderCurrentView();
    showToast("Reset to original image");
  });

  document.getElementById("btn-download").addEventListener("click", () => {
    if (state.stack.length === 0) {
      showToast("No image to download.");
      return;
    }
    const a = document.createElement("a");
    a.href = state.stack[state.stack.length - 1].b64;
    a.download = `CS303_VisionLab_${Date.now()}.png`;
    a.click();
  });

  // Theme & Fullscreen
  document.getElementById("btn-theme").addEventListener("click", () => {
    const next = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", next);
    if (state.stack.length > 0) {
      const top = state.stack[state.stack.length - 1];
      const orig = state.stack[0];
      drawHistogram(top.meta.hist, top.meta.otsu_t, top.meta.input_hist || orig.meta.hist);
    }
  });

  document.getElementById("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  document.getElementById("btn-greet-voice").addEventListener("click", () => {
    runWelcomeSequence(true);
  });

  updateStepNavIndicator();
}

// ---------------- Welcome Typewriter & Voice Greeting ----------------
let _welcomeRunId = 0;

function pickEnglishVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return (
    voices.find((v) => /aria|zira|jenny|samantha|google us english|natural/i.test(v.name) && v.lang.startsWith("en")) ||
    voices.find((v) => v.lang.startsWith("en")) ||
    null
  );
}

function speakWelcome(onStartCb, onEndCb) {
  if (!("speechSynthesis" in window)) {
    if (onEndCb) onEndCb();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance("Hello! Welcome to the World of Filters");
    const voice = pickEnglishVoice();
    if (voice) utter.voice = voice;
    utter.lang = "en-US";
    utter.rate = 0.96;
    utter.pitch = 1.05;
    utter.onstart = () => {
      if (onStartCb) onStartCb();
    };
    utter.onend = () => {
      if (onEndCb) onEndCb();
    };
    utter.onerror = () => {
      if (onEndCb) onEndCb();
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    if (onEndCb) onEndCb();
    return false;
  }
}

function runWelcomeSequence(fromUserClick = false) {
  const overlay = document.getElementById("welcome-overlay");
  const titleSpan = document.getElementById("welcome-title-text");
  const subSpan = document.getElementById("welcome-sub-text");
  const caretTitle = document.getElementById("caret-title");
  const caretSub = document.getElementById("caret-sub");
  const enterBtn = document.getElementById("btn-welcome-enter");
  const hint = document.getElementById("welcome-voice-hint");

  const runId = ++_welcomeRunId;
  const titleText = "Hello";
  const subText = "Welcome to the World of Filters";
  let speechStarted = false;
  let typingDone = false;
  let dismissed = false;

  overlay.classList.remove("fade-out");
  titleSpan.textContent = "";
  subSpan.textContent = "";
  caretTitle.classList.remove("hidden");
  caretSub.classList.add("hidden");
  hint.textContent = "Click to hear greeting & begin";

  const dismissOverlay = () => {
    if (dismissed || runId !== _welcomeRunId) return;
    dismissed = true;
    overlay.classList.add("fade-out");
  };

  // Start speaking as typing begins
  speakWelcome(
    () => {
      if (runId !== _welcomeRunId) return;
      speechStarted = true;
      hint.textContent = "Welcome ✨";
    },
    () => {
      if (runId !== _welcomeRunId) return;
      if (speechStarted && typingDone) {
        setTimeout(dismissOverlay, 550);
      }
    }
  );

  // Typewriter effect
  let i = 0;
  let j = 0;
  const typeStep = () => {
    if (runId !== _welcomeRunId || dismissed) return;
    if (i < titleText.length) {
      titleSpan.textContent += titleText[i++];
      setTimeout(typeStep, 90);
    } else if (j === 0) {
      caretTitle.classList.add("hidden");
      caretSub.classList.remove("hidden");
      subSpan.textContent += subText[j++];
      setTimeout(typeStep, 45);
    } else if (j < subText.length) {
      subSpan.textContent += subText[j++];
      setTimeout(typeStep, 42);
    } else {
      typingDone = true;
      caretSub.classList.add("hidden");
      if (speechStarted && !window.speechSynthesis?.speaking) {
        setTimeout(dismissOverlay, 600);
      }
    }
  };
  typeStep();

  const handleEnter = () => {
    if (runId !== _welcomeRunId || dismissed) return;
    // Complete text immediately if user clicks early
    titleSpan.textContent = titleText;
    subSpan.textContent = subText;
    caretTitle.classList.add("hidden");
    caretSub.classList.add("hidden");
    typingDone = true;

    if (!speechStarted) {
      speakWelcome(
        () => {
          speechStarted = true;
          hint.textContent = "Welcome ✨";
        },
        () => setTimeout(dismissOverlay, 450)
      );
      setTimeout(dismissOverlay, 2400);
    } else {
      dismissOverlay();
    }
  };

  enterBtn.onclick = handleEnter;
  overlay.onclick = (e) => {
    if (e.target === overlay || e.target.id === "welcome-card") {
      handleEnter();
    }
  };

  if (fromUserClick) {
    setTimeout(() => {
      if (!speechStarted && !dismissed && runId === _welcomeRunId) {
        dismissOverlay();
      }
    }, 3200);
  }
}

bindEvents();
runWelcomeSequence(false);
