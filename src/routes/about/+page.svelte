<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import Img from '$lib/components/Img.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { t } from 'svelte-i18n';

	const icons = {
		film: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
		rings:
			'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
		camera:
			'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z'
	};
</script>

<SEO title={$t('about.seo_title')} description={$t('about.seo_desc')} />

<div class="relative z-10 bg-brandDark text-brandLight overflow-x-hidden">
	<!-- Editorial Hero -->
	<section class="relative min-h-[76vh] md:min-h-[88vh] w-full flex flex-col justify-end overflow-hidden">
		<div class="absolute inset-0">
			<Img
				src="/images/image00001.jpeg"
				alt="HorseMaster Prestige Hero"
				class="w-full h-full object-cover object-[50%_22%] opacity-55 contrast-110"
				fetchpriority="high"
			/>
			<div class="absolute inset-0 bg-gradient-to-t from-brandDark via-brandDark/55 to-brandDark/40"></div>
		</div>

		<div class="relative z-10 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 sm:pb-24 text-center">
			<p class="text-brandAccent font-mono text-xs tracking-[0.4em] uppercase mb-5">
				{$t('about.est')}
			</p>
			<h1 class="font-display text-6xl sm:text-8xl lg:text-[9rem] leading-[0.88] font-semibold tracking-tight uppercase">
				<span class="block text-brandLight">{$t('about.hero_1')}</span>
				<span class="block italic text-stroke-white blue-glow mt-1">{$t('about.hero_2')}</span>
			</h1>
		</div>
	</section>

	<!-- Editorial Manifesto -->
	<section class="py-20 sm:py-32 px-6 max-w-7xl mx-auto">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
			<div use:reveal class="lg:col-span-8">
				<p class="font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-brandLight">
					{$t('about.intro_main')}
					<span class="text-brandAccent italic blue-glow"> {$t('about.intro_highlight')}</span>
				</p>
			</div>
			<div use:reveal={{ delay: 120 }} class="lg:col-span-4">
				<p class="text-brandMuted text-base leading-relaxed border-l-2 border-brandBlue/50 pl-6">
					{$t('about.intro_sub')}
				</p>
			</div>
		</div>
	</section>

	<!-- Two-Column Feature Showcase -->
	<section class="px-6 pb-24 sm:pb-32 max-w-7xl mx-auto">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			<!-- Left Card: Production & Film (fixed: description always visible on mobile & desktop) -->
			<div
				use:reveal
				class="group relative min-h-[540px] lg:min-h-[640px] w-full rounded-[2.5rem] overflow-hidden surface-card flex flex-col justify-end"
			>
				<div class="absolute inset-0 overflow-hidden">
					<Img
						src="/images/image00007.jpeg"
						sizes="(min-width: 1024px) 860px, 200vw"
						alt="Filmska produkcija"
						loading="lazy"
						class="w-full h-full object-cover opacity-65 transition-transform duration-1000 ease-quint group-hover:scale-105"
					/>
					<div class="absolute inset-0 bg-gradient-to-t from-brandDark via-brandDark/75 to-brandDark/20"></div>
				</div>

				<div class="relative z-20 p-8 sm:p-12">
					<div class="flex items-center gap-3 mb-5">
						<span class="w-10 h-px bg-brandAccent"></span>
						<span class="text-brandAccent font-mono text-[11px] uppercase tracking-[0.28em]">
							{$t('about.prod_tag')}
						</span>
					</div>

					<h2 class="font-display text-4xl sm:text-6xl font-semibold italic text-white leading-[0.98] mb-5">
						{@html $t('about.prod_title').replace('\n', '<br>')}
					</h2>

					<p class="text-brandLight/85 max-w-md text-base leading-relaxed mb-8">
						{$t('about.prod_desc')}
					</p>

					<a
						href="/usluge#film"
						class="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-white/[0.06] text-white group-hover:bg-brandBlue group-hover:border-brandBlue transition-all duration-300"
						aria-label={$t('about.prod_tag')}
					>
						<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d={icons.film} />
						</svg>
					</a>
				</div>
			</div>

			<!-- Right Card: Events & Memories -->
			<div
				use:reveal={{ delay: 120 }}
				class="surface-card rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-between"
			>
				<div>
					<span class="text-brandAccent font-mono text-[11px] uppercase tracking-[0.28em] mb-5 block">
						{$t('about.event_tag')}
					</span>
					<h2 class="font-display text-4xl sm:text-6xl font-semibold italic text-brandLight leading-[0.98] mb-10">
						{@html $t('about.event_title').replace('\n', '<br>')}
					</h2>

					<div class="space-y-5">
						<div class="group/item flex items-start gap-5 p-6 rounded-3xl border border-white/[0.07] bg-white/[0.02] hover:border-brandBlue/40 hover:bg-brandBlue/[0.06] transition-all duration-300">
							<div class="w-11 h-11 rounded-2xl bg-brandBlue/15 border border-brandBlue/25 flex items-center justify-center text-brandAccent shrink-0 group-hover/item:bg-brandBlue group-hover/item:text-white transition-colors">
								<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path d={icons.rings} />
								</svg>
							</div>
							<div>
								<h3 class="text-xl font-bold tracking-tight text-brandLight mb-2 group-hover/item:text-brandAccent transition-colors">
									{$t('about.wedding_title')}
								</h3>
								<p class="text-brandMuted text-sm leading-relaxed">
									{$t('about.wedding_desc')}
								</p>
							</div>
						</div>

						<div class="group/item flex items-start gap-5 p-6 rounded-3xl border border-white/[0.07] bg-white/[0.02] hover:border-brandBlue/40 hover:bg-brandBlue/[0.06] transition-all duration-300">
							<div class="w-11 h-11 rounded-2xl bg-brandBlue/15 border border-brandBlue/25 flex items-center justify-center text-brandAccent shrink-0 group-hover/item:bg-brandBlue group-hover/item:text-white transition-colors">
								<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path d={icons.camera} />
								</svg>
							</div>
							<div>
								<h3 class="text-xl font-bold tracking-tight text-brandLight mb-2 group-hover/item:text-brandAccent transition-colors">
									{$t('about.photo_title')}
								</h3>
								<p class="text-brandMuted text-sm leading-relaxed">
									{$t('about.photo_desc')}
								</p>
							</div>
						</div>
					</div>
				</div>

				<div class="mt-10 pt-6 border-t border-white/[0.08] flex items-center justify-between gap-4">
					<p class="text-brandMuted text-xs font-mono uppercase tracking-[0.2em]">
						{$t('about.event_footer')}
					</p>
					<span class="text-2xl text-brandAccent" aria-hidden="true">✦</span>
				</div>
			</div>
		</div>
	</section>

	<!-- Luxury Dark-Sapphire CTA Band -->
	<section class="relative overflow-hidden border-t border-white/[0.08] py-24 sm:py-32 px-6">
		<div
			class="absolute inset-0 bg-gradient-to-br from-brandDeep/75 via-brandDark to-brandBlue/20 pointer-events-none"
			aria-hidden="true"
		></div>

		<div use:reveal class="relative z-10 max-w-4xl mx-auto text-center">
			<p class="font-mono text-xs uppercase tracking-[0.35em] text-brandAccent mb-6">
				{$t('about.cta_tag')}
			</p>
			<h2 class="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold italic leading-[0.94] text-brandLight mb-12">
				{@html $t('about.cta_title').replace('\n', '<br>')}
			</h2>
			<a href="/contact" class="btn-primary">
				<span>{$t('about.cta_btn')}</span>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
		</div>
	</section>
</div>
