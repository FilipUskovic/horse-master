<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import SEO from '$lib/components/SEO.svelte';
	import { locale, t } from 'svelte-i18n';

	interface Project {
		year: string;
		title: string;
		title_en: string;
		client: string;
		client_en: string;
		link: string;
		type: string;
		type_en: string;
	}

	const projects: Project[] = [
		{
			year: '2025—',
			title: 'Ero s onoga svijeta',
			title_en: 'Ero the Joker',
			client: 'Hrvatsko narodno kazalište u Zagrebu',
			client_en: 'Croatian National Theatre in Zagreb',
			link: 'https://www.hnk.hr/hr/opera/predstave/ero-s-onoga-svijeta/',
			type: 'Opera / Teatar',
			type_en: 'Opera / Theatre'
		}
	];

	function getField(p: Project, field: 'title' | 'client' | 'type') {
		return $locale === 'en' ? p[`${field}_en`] : p[field];
	}
</script>

<SEO title="{$t('portfolio.seo_title')} | HorseMaster Prestige" description={$t('portfolio.seo_desc')} />

<div class="relative z-10 bg-brandDark text-brandLight min-h-screen">
	<!-- Editorial Header -->
	<section class="pt-36 sm:pt-44 pb-16 sm:pb-20 px-6 max-w-7xl mx-auto border-b border-white/[0.08]">
		<div class="space-y-4">
			<p class="text-brandAccent font-mono text-xs uppercase tracking-[0.35em]">
				{$t('portfolio.tag')}
			</p>
			<h1 class="font-display text-5xl min-[400px]:text-6xl sm:text-8xl lg:text-[8.5rem] font-semibold uppercase tracking-tight leading-[0.88]">
				{$t('portfolio.title_main')}<span class="italic text-stroke-white blue-glow">{$t('portfolio.title_highlight')}</span>
			</h1>
		</div>
	</section>

	<!-- Featured Projects -->
	<section class="px-6 py-16 sm:py-24 max-w-7xl mx-auto">
		<div class="space-y-6">
			{#each projects as project, i (project.link)}
				<a
					href={project.link}
					target="_blank"
					rel="noopener noreferrer"
					use:reveal={i * 100}
					class="group surface-card block rounded-[2.25rem] p-8 sm:p-12 lg:p-14 transition-all duration-500 ease-quint hover:border-brandBlue/45 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
					aria-label="{getField(project, 'title')} — {getField(project, 'client')}"
				>
					<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
						<div class="lg:col-span-3 space-y-2">
							<span class="block text-brandAccent font-mono text-sm tracking-widest uppercase">
								{project.year}
							</span>
							<span class="inline-block px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-brandMuted text-[11px] font-medium uppercase tracking-[0.18em]">
								{getField(project, 'type')}
							</span>
						</div>

						<div class="lg:col-span-7 transition-transform duration-500 ease-quint group-hover:translate-x-2">
							<h2 class="font-display text-4xl sm:text-6xl font-semibold italic tracking-tight leading-[0.98] text-brandLight group-hover:text-brandAccent transition-colors">
								{getField(project, 'title')}
							</h2>
							<p class="text-brandMuted text-sm sm:text-base mt-4 font-medium tracking-wide">
								{getField(project, 'client')}
							</p>
						</div>

						<div class="lg:col-span-2 flex items-center lg:justify-end gap-3">
							<span class="font-mono text-xs uppercase tracking-[0.2em] text-brandAccent">
								{$t('portfolio.cursor_view')}
							</span>
							<div class="w-12 h-12 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center transition-all duration-300 group-hover:bg-brandBlue group-hover:border-brandBlue group-hover:text-white">
								<svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
								</svg>
							</div>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- Luxury CTA -->
	<section class="relative overflow-hidden py-24 sm:py-32 px-6 border-t border-white/[0.08]">
		<div
			class="absolute inset-0 bg-gradient-to-t from-brandDeep/40 via-transparent to-transparent pointer-events-none"
			aria-hidden="true"
		></div>
		<div use:reveal class="relative z-10 max-w-4xl mx-auto text-center">
			<h3 class="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold italic leading-[0.95] text-brandLight mb-10">
				{$t('portfolio.cta_title')}
				<span class="block text-brandAccent blue-glow mt-2">{$t('portfolio.cta_highlight')}</span>
			</h3>

			<a href="/contact" class="btn-primary">
				<span>{$t('portfolio.cta_btn')}</span>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
		</div>
	</section>
</div>
