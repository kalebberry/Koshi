<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import {
	generateCompositions,
	getCategoryCounts,
	recipes,
	studySignature,
	type AspectRatio,
	type Block,
	type CompositionCategory,
} from '../lib/compositions';
import { exportBoth, exportCSS, exportHTML } from '../lib/export';

// -----------------------------------------------------------------------------
// Reactive State
// -----------------------------------------------------------------------------

const batch = ref(0);
const selected = ref(0);
const activeCategory = ref<CompositionCategory>('all');
const previewWidth = ref(960);
const showCode = ref(false);
const showContent = ref(true);
const showDebug = ref(false);
const gap = ref(20);
const copied = ref('');

// On narrow screens the workspace shows either the list or the detail ("drill-down").
// On wide screens both are always visible side by side and this value has no visual effect.
const view = ref<'list' | 'detail'>('list');
const listItems: HTMLElement[] = [];
const detailHead = ref<HTMLElement | null>(null);
let interacted = false;

// -----------------------------------------------------------------------------
// Computed Properties
// -----------------------------------------------------------------------------

const categories = computed(() => getCategoryCounts());
const studies = computed(() =>
	generateCompositions(batch.value, activeCategory.value, 12)
);
const active = computed(() => studies.value[selected.value] ?? studies.value[0]!);
const generatedCode = computed(() => (active.value ? exportHTML(active.value) : ''));

// -----------------------------------------------------------------------------
// Actions
// -----------------------------------------------------------------------------

const isNarrow = () => window.matchMedia('(max-width: 740px)').matches;

function setCategory(cat: CompositionCategory) {
	activeCategory.value = cat;
	batch.value = 0;
	selected.value = 0;
	showCode.value = false;
	copied.value = '';
	interacted = true;
}

function regenerate() {
	batch.value += 1;
	selected.value = 0;
	showCode.value = false;
	copied.value = '';
	interacted = true;
}

/** Select a study. `open` also moves to the detail view (used by tap/click and Enter). */
function pick(index: number, open = false) {
	selected.value = index;
	showCode.value = false;
	copied.value = '';
	interacted = true;
	if (open) {
		view.value = 'detail';
		nextTick(() => {
			if (isNarrow()) {
				window.scrollTo({ top: 0 });
				detailHead.value?.focus({ preventScroll: true });
			}
		});
	}
}

function showList() {
	view.value = 'list';
	nextTick(() => listItems[selected.value]?.focus());
}

function step(delta: number) {
	const count = studies.value.length;
	pick((selected.value + delta + count) % count);
}

/** Arrow keys, Home and End move through the list; the preview follows the selection. */
function onListKey(event: KeyboardEvent, index: number) {
	const last = studies.value.length - 1;
	let next = -1;
	if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = Math.min(last, index + 1);
	else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = Math.max(0, index - 1);
	else if (event.key === 'Home') next = 0;
	else if (event.key === 'End') next = last;
	if (next < 0) return;
	event.preventDefault();
	pick(next);
	nextTick(() => listItems[next]?.focus());
}

function kindClass(block: Block) {
	const parts = ['block--' + block.kind];
	if (block.height) {
		parts.push('block--' + block.height);
	}
	if (block.ratio) {
		parts.push('block--ratio-' + block.ratio.replace('/', '-'));
	}
	if (block.subgrid) {
		parts.push('block--subgrid');
	}
	return parts.join(' ');
}

function ratioLabel(ratio: AspectRatio): string {
	switch (ratio) {
		case '16/9':
			return '16 : 9 Cinema';
		case '4/3':
			return '4 : 3 Standard';
		case '1/1':
			return '1 : 1 Square';
		case 'golden':
			return '1 : 1.618 Golden';
		case 'silver':
			return '1 : 1.414 Silver';
		case '3/4':
			return '3 : 4 Portrait';
		default:
			return ratio;
	}
}

async function copy(type: 'html' | 'css' | 'both') {
	if (!active.value) return;
	const content =
		type === 'html'
			? exportHTML(active.value)
			: type === 'css'
				? exportCSS
				: exportBoth(active.value);
	try {
		await navigator.clipboard.writeText(content);
		copied.value = type;
	} catch {
		showCode.value = true;
		copied.value = 'unavailable';
	}
}

// -----------------------------------------------------------------------------
// Deep links: /lab/#recipe-id opens that recipe; choosing a recipe updates the hash
// -----------------------------------------------------------------------------

onMounted(() => {
	const id = decodeURIComponent(window.location.hash.slice(1));
	const hit = recipes.find((recipe) => recipe.id === id);
	if (!hit) return;
	activeCategory.value = hit.category;
	batch.value = 0;
	selected.value = Math.max(0, generateCompositions(0, hit.category, 12).findIndex((s) => s.id === id));
	view.value = 'detail';
});

watch(
	() => active.value?.id,
	(id) => {
		if (interacted && id) window.history.replaceState(null, '', '#' + id);
	}
);
</script>

<template>
	<div class="lab-shell" :data-view="view">
		<div class="lab-top">
			<!-- Hero Section -->
			<section class="hero">
				<span class="overline">Layout Archetype Engine</span>
				<h1>
					Explore the space
					<em>between elements.</em>
				</h1>
				<p>
					Production-ready editorial, hero, subgrid, and ratio compositions. Built on twelve harmonized
					fractional tracks to scaffold client websites and landing pages in seconds.
				</p>
			</section>

			<h2 class="sr-only">Compositions</h2>

			<div class="category-filter-bar" role="group" aria-label="Composition archetypes">
				<button
					v-for="cat in categories"
					:key="cat.id"
					type="button"
					class="category-pill"
					:class="{ 'category-pill--active': activeCategory === cat.id }"
					:aria-pressed="activeCategory === cat.id"
					@click="setCategory(cat.id)"
				>
					{{ cat.label }}
					<span class="category-count">{{ cat.count }}</span>
				</button>
			</div>
		</div>

		<!-- Workspace: a compact list beside the live preview (stacked, drill-down on phones) -->
		<div class="vl-sidebar-grid workspace-grid">
			<nav class="study-nav" aria-label="Composition studies">
				<div class="study-nav__head">
					<span>{{ studies.length }} compositions</span>
					<button class="button" type="button" @click="regenerate">↻ Shuffle set</button>
				</div>
				<ol class="study-list">
					<li v-for="(study, index) in studies" :key="study.id">
						<button
							:ref="(el) => { if (el) listItems[index] = el as HTMLElement; }"
							class="study-item"
							:class="{ 'study-item--selected': selected === index }"
							type="button"
							:aria-current="selected === index ? 'true' : undefined"
							:tabindex="selected === index ? 0 : -1"
							@click="pick(index, true)"
							@keydown="onListKey($event, index)"
						>
							<div class="study-thumb" aria-hidden="true">
								<div class="study-sketch">
									<div
										v-for="(row, rowIndex) in study.rows"
										:key="rowIndex"
										class="vl-grid"
										vl-cols="12"
									>
										<div
											v-for="(block, blockIndex) in row"
											:key="blockIndex"
											class="sketch-block"
											:class="'sketch-block--' + block.kind"
											:vl-col-span="block.span"
											:vl-offset="block.offset || undefined"
										>
											<template v-if="block.kind === 'text'">
												<i></i>
												<i></i>
												<i></i>
											</template>
											<template v-else-if="block.kind === 'card'">
												<div class="sketch-card-lines">
													<b class="s-tag"></b>
													<b class="s-title"></b>
													<b class="s-desc"></b>
												</div>
											</template>
										</div>
									</div>
								</div>
							</div>
							<span class="study-item__text">
								<span class="study-item__no">{{ String(index + 1).padStart(2, '0') }} · {{ study.categoryLabel }}</span>
								<strong>{{ study.title }}</strong>
								<span class="study-item__sig">{{ studySignature(study) }}</span>
							</span>
						</button>
					</li>
				</ol>
			</nav>

			<!-- Selected Composition Detail -->
			<section v-if="active" class="detail-pane" aria-labelledby="detail-title">
				<div class="detail-head">
					<div class="detail-head__text">
						<button type="button" class="back-link" @click="showList">← All compositions</button>
						<span class="overline">{{ active.categoryLabel }} · STUDY {{ String(selected + 1).padStart(2, '0') }} / {{ String(studies.length).padStart(2, '0') }}</span>
						<h2 id="detail-title" ref="detailHead" tabindex="-1">{{ active.title }}</h2>
						<p class="study-description">{{ active.description }}</p>
					</div>
					<div class="detail-steps">
						<button type="button" class="button" aria-label="Previous composition" @click="step(-1)">←</button>
						<button type="button" class="button" aria-label="Next composition" @click="step(1)">→</button>
					</div>
				</div>

				<!-- Preview Control Bar -->
				<div class="control-bar">
					<label class="width-label" for="preview-width">
						Preview width
						<output for="preview-width">{{ previewWidth }}px</output>
					</label>
					<input
						id="preview-width"
						v-model.number="previewWidth"
						class="width-slider"
						type="range"
						min="320"
						max="1200"
						step="10"
						aria-label="Composition preview width in pixels"
					/>
					<button type="button" class="width-reset" @click="previewWidth = 960">Reset</button>
					<label class="switch-label">
						<input v-model="showContent" type="checkbox" />
						Sample content
					</label>
					<label class="switch-label">
						<input v-model="showDebug" type="checkbox" />
						Lattice guides (vl-debug)
					</label>
					<label class="gap-label">
						Gap
						<input v-model.number="gap" type="range" min="8" max="40" step="4" />
						<output>{{ gap }}px</output>
					</label>
				</div>

				<!-- Interactive Preview Stage -->
				<div class="preview-stage">
					<div
						class="preview-canvas"
						:style="{ '--preview-width': previewWidth + 'px' }"
					>
						<div class="preview-paper">
							<div class="preview-mast">
								<span>格子 / VAELIS · {{ active.categoryLabel.toUpperCase() }}</span>
								<span>STUDY {{ String(selected + 1).padStart(2, '0') }} · {{ active.signature }}</span>
							</div>
							<div
								class="vl-composition"
								:vl-debug="showDebug ? '' : undefined"
								:style="{ '--vl-gutter': gap + 'px' }"
							>
								<div
									v-for="(row, rowIndex) in active.rows"
									:key="rowIndex"
									class="vl-grid"
									vl-cols="12"
								>
									<div
										v-for="(block, blockIndex) in row"
										:key="blockIndex"
										class="preview-block"
										:class="kindClass(block)"
										:vl-col-span="block.span"
										:vl-row-span="block.rowSpan || undefined"
										:vl-ratio="block.ratio || undefined"
										:vl-subgrid="block.subgrid || undefined"
										:vl-offset="block.offset || undefined"
									>
										<template v-if="showContent">
											<!-- Subgrid Card -->
											<template v-if="block.kind === 'card'">
												<div class="sample-card" :vl-subgrid="block.subgrid || undefined">
													<span class="card-eyebrow">{{ block.cardData?.eyebrow || 'Feature ' + (blockIndex + 1) }}</span>
													<h4 class="card-title">{{ block.cardData?.title || block.title || 'Harmonized Track' }}</h4>
													<p class="card-desc">{{ block.cardData?.description || block.text || 'Card body copy snaps to shared row tracks across columns.' }}</p>
													<div class="card-action">
														<span class="card-link">{{ block.cardData?.cta || 'Explore Specimen →' }}</span>
													</div>
												</div>
											</template>

											<!-- Image with Ratio -->
											<template v-else-if="block.kind === 'image'">
												<div class="sample-image">
													<span v-if="block.ratio" class="sample-image__badge">{{ ratioLabel(block.ratio) }}</span>
													<span class="sample-image__title">{{ block.title || 'VISUAL / MEDIA' }}</span>
												</div>
											</template>

											<!-- Key Stat -->
											<template v-else-if="block.kind === 'stat'">
												<div class="sample-stat">
													<div class="sample-stat__val">{{ block.statData?.value || '99.4%' }}</div>
													<div class="sample-stat__label">{{ block.statData?.label || block.title || 'Metric' }}</div>
													<small v-if="block.statData?.note" class="sample-stat__note">{{ block.statData.note }}</small>
												</div>
											</template>

											<!-- Quote -->
											<template v-else-if="block.kind === 'quote'">
												<div class="sample-quote">
													<p>“{{ block.quote || 'Space is not emptiness; it is the structure that gives form meaning.' }}”</p>
													<cite v-if="block.author">— {{ block.author }}</cite>
												</div>
											</template>

											<!-- Text -->
											<template v-else-if="block.kind === 'text'">
												<div class="sample-copy">
													<span class="overline">{{ block.subtitle || 'Editorial study' }}</span>
													<h3>{{ block.title || 'Space shapes the story.' }}</h3>
													<p>{{ block.text || 'Every composition begins with proportion, rhythm, and a considered relationship between elements.' }}</p>
												</div>
											</template>
										</template>

										<!-- Wireframe Mode -->
										<template v-else-if="block.kind !== 'space'">
											<div class="wire-block-inner">
												<span class="wire-label">{{ block.span }} / 12</span>
												<span v-if="block.ratio" class="wire-tag">{{ block.ratio }}</span>
												<span v-else-if="block.subgrid" class="wire-tag">subgrid</span>
												<span v-else-if="block.rowSpan" class="wire-tag">row-span {{ block.rowSpan }}</span>
											</div>
										</template>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Export Bar -->
				<div class="export-bar">
					<div>
						<span class="overline">TAKE IT TO PRODUCTION</span>
						<p>Copy the Vaelis structure and drop it straight into your client project or template.</p>
					</div>
					<div class="export-buttons">
						<button type="button" class="button" @click="showCode = !showCode">
							{{ showCode ? 'Hide code' : 'View HTML' }}
						</button>
						<button type="button" class="button" @click="copy('html')">
							{{ copied === 'html' ? 'HTML copied ✓' : 'Copy HTML' }}
						</button>
						<button type="button" class="button" @click="copy('css')">
							{{ copied === 'css' ? 'CSS copied ✓' : 'Copy CSS' }}
						</button>
						<button type="button" class="button button--primary" @click="copy('both')">
							{{ copied === 'both' ? 'Both copied ✓' : 'Copy HTML + CSS' }}
						</button>
					</div>
				</div>

				<!-- Code Display Panel -->
				<pre v-if="showCode" class="code-panel"><code>{{ generatedCode }}</code></pre>

				<p v-if="copied === 'unavailable'" class="copy-note">
					Clipboard access was not available. Copy the markup from the panel above.
				</p>
			</section>
		</div>
	</div>
</template>
