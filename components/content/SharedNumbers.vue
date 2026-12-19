<template>
  <figure ref="fig" class="not-prose my-10 border-y border-black py-6">
    <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
      <p class="m-0 flex items-baseline gap-3" aria-live="polite">
        <span class="font-garamond text-[64px] leading-[0.8] tabular-nums">{{ stat[0] }}</span>
        <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-600">{{ stat[1] }}</span>
      </p>
      <div class="flex w-full sm:w-auto" role="group" aria-label="Which design to show">
        <button
          v-for="(label, s) in STEPS"
          :key="label"
          type="button"
          class="flex-1 sm:flex-none -ml-px first:ml-0 px-3 py-3 sm:py-2 border border-black font-mono text-[11px] uppercase tracking-[0.08em] whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          :class="step === s ? 'bg-black text-paper' : 'bg-paper text-black hover:bg-[#f4e2d4]'"
          :aria-pressed="step === s"
          @click="go(s)"
        >
          {{ label }}
        </button>
      </div>
    </div>

    <div class="mt-7 max-w-[640px] mx-auto">
      <div class="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-gray-600 mb-2">
        <span>{{ N }} drivers</span>
        <span>{{ N }} customers</span>
      </div>
      <svg viewBox="0 0 520 304" class="block w-full h-auto" role="img" aria-labelledby="sn-title sn-desc" @mouseleave="held = false">
        <title id="sn-title">{{ stat[0] }} {{ stat[1] }}</title>
        <desc id="sn-desc">{{ caption }}</desc>

        <g fill="none">
          <template v-for="(p, i) in base" :key="i">
            <path v-if="i !== on" :d="left(i, i)" :stroke="FADE" />
            <path v-if="i !== on" :d="right(i, p.c)" :stroke="FADE" />
          </template>
          <g :opacity="u" :stroke="INK" :stroke-width="on === N ? 2.2 : 1.2" :stroke-dasharray="on === N ? '' : '5 4'">
            <path :d="`M${XL},${y(extra.d)} C150,${y(extra.d)} 150,${Y2} ${CX - 56},${Y2}`" />
            <path :d="`M${CX + 56},${Y2} C370,${Y2} 370,${y(extra.c)} ${XR},${y(extra.c)}`" />
          </g>
          <template v-if="on < N">
            <path :d="left(on, on)" :stroke="INK" stroke-width="2.2" />
            <path :d="right(on, cur.c)" :stroke="INK" stroke-width="2.2" />
          </template>
        </g>

        <!-- one box per pair; sharing slides them all onto the same spot -->
        <rect
          v-for="(_, k) in base"
          :key="k"
          :x="CX - bw / 2"
          :y="by(k) - bh / 2"
          :width="bw"
          :height="bh"
          :fill="t > 0.5 || k === on ? HI : PAPER"
          :stroke="INK"
        />
        <text :x="CX" :y="CY + 6" :opacity="Math.max(0, (t - 0.6) / 0.4)" text-anchor="middle" class="font-mono" font-size="16" letter-spacing="1.5">000111</text>

        <g :opacity="u">
          <rect :x="CX - 56" :y="Y2 - 22" width="112" height="44" :fill="on === N ? HI : PAPER" :stroke="INK" />
          <text :x="CX" :y="Y2 + 6" text-anchor="middle" class="font-mono" font-size="16" letter-spacing="1.5">000222</text>
        </g>

        <template v-for="(_, i) in base" :key="i">
          <circle :cx="XL" :cy="y(i)" :r="cur.d === i ? 5.5 : 3.2" :fill="cur.d === i ? INK : PAPER" :stroke="INK" />
          <circle :cx="XR" :cy="y(i)" :r="cur.c === i ? 5.5 : 3.2" :fill="cur.c === i ? INK : PAPER" :stroke="INK" />
          <!-- wide invisible strips so the small dots are easy to point at or tap -->
          <rect :x="0" :y="y(i) - STEP / 2" :width="XL + 40" :height="STEP" fill="transparent" @pointerenter="hold(i)" @click="hold(i)" />
          <rect :x="XR - 40" :y="y(i) - STEP / 2" :width="80" :height="STEP" fill="transparent" @pointerenter="hold(from(i))" @click="hold(from(i))" />
        </template>
      </svg>
    </div>

    <dl class="mt-6 mb-0 grid grid-cols-3 border-t border-[#ddd8cf]" aria-hidden="true">
      <div v-for="[k, v] in lookup" :key="k" class="pt-3">
        <dt class="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-600">{{ k }}</dt>
        <dd class="m-0 mt-1 font-mono text-[14px] text-black">{{ v }}</dd>
      </div>
    </dl>

    <figcaption class="mt-5 font-garamond italic text-[18px] leading-[1.45] text-gray-600 max-w-[62ch]">{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
const INK = "#1b1b1b", FADE = "#d6d0c4", PAPER = "#fbfaf7", HI = "#f4e2d4";
const N = 24, STEP = 12, XL = 40, XR = 480, CX = 260, CY = 14 + ((N - 1) * STEP) / 2, Y2 = 256;
const STEPS = ["One per pair", "Shared", "Second order"];

const y = (i: number) => 14 + i * STEP;
// a fixed shuffle (7 is coprime to 24) so the pairs cross instead of running straight across
const to = (i: number) => (i * 7 + 3) % N;
const base = Array.from({ length: N }, (_, i) => ({ d: i, c: to(i), n: 0 }));
const from = (j: number) => base.findIndex((p) => p.c === j);
// the driver who takes a second customer in the last step
const extra = { d: 6, c: 9, n: 1 };
const pad = (i: number) => String(i + 1).padStart(2, "0");

const step = ref(0);
const t = ref(0); // 0 = a number per pair, 1 = all on one number
const u = ref(0); // the second number fading in
const on = ref(0); // highlighted pair; N means the extra one
const held = ref(false);
const cur = computed(() => (on.value === N ? extra : base[on.value]));

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const bw = computed(() => lerp(40, 112, t.value));
const bh = computed(() => lerp(8, 44, t.value));
const by = (k: number) => lerp(y(k), CY, t.value);
const left = (i: number, k: number) => {
  const x = CX - bw.value / 2, m = (XL + x) / 2;
  return `M${XL},${y(i)} C${m},${y(i)} ${m},${by(k)} ${x},${by(k)}`;
};
const right = (k: number, j: number) => {
  const x = CX + bw.value / 2, m = (XR + x) / 2;
  return `M${x},${by(k)} C${m},${by(k)} ${m},${y(j)} ${XR},${y(j)}`;
};

const stat = computed(() => [[N, `numbers for ${N} pairs`], [1, `number for ${N} pairs`], [2, `numbers for ${N + 1} pairs`]][step.value]);
const lookup = computed(() => [
  ["Caller", `Driver ${pad(cur.value.d)}`],
  ["Dials", cur.value.n ? "000222" : step.value ? "000111" : `0003${pad(on.value)}`],
  ["Reaches", `Customer ${pad(cur.value.c)}`],
]);
const caption = computed(() => [
  `The obvious design. Every pair gets a number of its own, so ${N} pairs rent ${N} numbers.`,
  `The patented design. Everyone dials the same number, and who is calling decides who answers. Drawn with ${N} pairs; in practice one number carries hundreds.`,
  `Driver ${pad(extra.d)} takes a second customer. If both shared 000111, the system could not tell which one the driver meant, so the new pair gets a second number.`,
][step.value]);

const hold = (i: number) => { on.value = i; held.value = true; };

let still = true, raf = 0;
function go(s: number) {
  step.value = s;
  held.value = s === 2;
  on.value = s === 2 ? N : on.value === N ? extra.d : on.value;
  const T = s ? 1 : 0, U = s === 2 ? 1 : 0, t0 = t.value, u0 = u.value, start = performance.now();
  cancelAnimationFrame(raf);
  if (still) { t.value = T; u.value = U; return; }
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / 700), e = k * k * (3 - 2 * k);
    t.value = lerp(t0, T, e);
    u.value = lerp(u0, U, e);
    if (k < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}

const fig = ref<HTMLElement>();
let timer: ReturnType<typeof setInterval> | undefined, seen: IntersectionObserver | undefined;
onMounted(() => {
  still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) return;
  // steps through the pairs on its own; pointing at a dot takes over
  timer = setInterval(() => { if (!held.value && step.value < 2) on.value = (on.value + 5) % N; }, 1600);
  // the first time it scrolls into view, collapse the numbers once so the point lands without a click
  seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen?.disconnect();
    setTimeout(() => step.value === 0 && go(1), 1100);
  }, { threshold: 0.6 });
  seen.observe(fig.value!);
});
onUnmounted(() => { clearInterval(timer); cancelAnimationFrame(raf); seen?.disconnect(); });
</script>
