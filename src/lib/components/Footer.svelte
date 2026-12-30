<script lang="ts">
	import { SERVICES } from '$lib/data/services';
	import { locale, t } from 'svelte-i18n';

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	const currentYear = new Date().getFullYear();

	const navLinks = [
		{ href: '/', key: 'nav.start' },
		{ href: '/about', key: 'nav.about' },
		{ href: '/usluge', key: 'nav.services' },
		{ href: '/portfolio', key: 'nav.portfolio' },
		{ href: '/gallery', key: 'nav.gallery' },
		{ href: '/news', key: 'nav.news' },
		{ href: '/contact', key: 'nav.contact' }
	];
</script>

<footer
	class="relative bg-brandDark text-brandMuted border-t border-white/[0.08] pt-20 pb-28 lg:pb-14 overflow-hidden"
>
	<div
		class="absolute -bottom-24 right-0 w-96 h-96 bg-brandBlue/[0.06] blur-[120px] rounded-full pointer-events-none"
		aria-hidden="true"
	></div>

	<div class="max-w-7xl mx-auto px-6">
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 pb-16">
			<!-- Brand column -->
			<div class="space-y-6">
				<a
					href="/"
					class="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent rounded-lg"
					aria-label="HorseMaster Početna"
				>
					<span class="w-2 h-2 rounded-full bg-brandBlue shadow-[0_0_12px_rgba(59,130,246,0.9)]"></span>
					<span class="text-lg font-extrabold tracking-[0.26em] text-brandLight uppercase">
						HORSE<span class="text-brandAccent">MASTER</span>
					</span>
				</a>
				<p class="text-sm leading-relaxed text-brandMuted max-w-xs font-light">
					{$t('footer.description')}
				</p>

				<div class="flex items-center gap-3 pt-2">
					<a
						href="https://facebook.com"
						target="_blank"
						rel="noopener noreferrer"
						class="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-brandMuted hover:text-brandLight hover:border-brandBlue/50 hover:bg-brandBlue/10 transition-all duration-300"
						aria-label="Facebook"
					>
						<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
						</svg>
					</a>
					<a
						href="https://instagram.com"
						target="_blank"
						rel="noopener noreferrer"
						class="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-brandMuted hover:text-brandLight hover:border-brandBlue/50 hover:bg-brandBlue/10 transition-all duration-300"
						aria-label="Instagram"
					>
						<svg
							class="w-4 h-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
							<path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
							<line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
						</svg>
					</a>
				</div>
			</div>

			<!-- Navigation column -->
			<div>
				<h3 class="text-brandLight font-mono text-[11px] font-medium uppercase tracking-[0.25em] mb-6">
					{$t('footer.nav_title')}
				</h3>
				<ul class="space-y-3 text-xs font-semibold uppercase tracking-[0.14em]">
					{#each navLinks as link (link.href)}
						<li>
							<a
								href={link.href}
								class="inline-flex items-center gap-2.5 text-brandMuted hover:text-brandLight transition-colors group"
							>
								<span class="text-brandBlue/50 group-hover:text-brandAccent transition-colors">/</span>
								<span>{$t(link.key)}</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Services quick links column -->
			<div>
				<h3 class="text-brandLight font-mono text-[11px] font-medium uppercase tracking-[0.25em] mb-6">
					{$t('nav.services')}
				</h3>
				<ul class="space-y-3 text-xs font-medium">
					{#each SERVICES as service (service.id)}
						<li>
							<a
								href="/usluge#{service.id}"
								class="inline-flex items-center gap-2.5 text-brandMuted hover:text-brandLight transition-colors group"
							>
								<span class="w-1 h-1 rounded-full bg-brandBlue/50 group-hover:bg-brandAccent transition-colors"></span>
								<span>{$locale === 'en' ? service.homeTitle_en : service.homeTitle}</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Contact column -->
			<div>
				<h3 class="text-brandLight font-mono text-[11px] font-medium uppercase tracking-[0.25em] mb-6">
					{$t('footer.contact_title')}
				</h3>
				<ul class="space-y-4 text-xs font-medium">
					<li class="flex items-center gap-3.5 text-brandMuted">
						<div class="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center shrink-0 text-brandAccent">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true">
								<rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
								<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
							</svg>
						</div>
						<span class="text-brandLight/90 font-semibold tracking-wider uppercase">A&amp;P CONSULTING</span>
					</li>
					<li class="flex items-center gap-3.5 text-brandMuted">
						<div class="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center shrink-0 text-brandAccent">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true">
								<path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
								<path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
							</svg>
						</div>
						<span>{$t('footer.location')}</span>
					</li>
					<li>
						<a
							href="tel:+385911355169"
							class="flex items-center gap-3.5 text-brandMuted hover:text-brandLight transition-colors group"
						>
							<div class="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] group-hover:border-brandBlue/40 flex items-center justify-center shrink-0 text-brandAccent transition-colors">
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true">
									<path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
								</svg>
							</div>
							<span>+385 91 135 5169</span>
						</a>
					</li>
					<li>
						<a
							href="mailto:info@horsemaster.hr"
							class="flex items-center gap-3.5 text-brandMuted hover:text-brandLight transition-colors group"
						>
							<div class="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] group-hover:border-brandBlue/40 flex items-center justify-center shrink-0 text-brandAccent transition-colors">
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true">
									<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
								</svg>
							</div>
							<span>info@horsemaster.hr</span>
						</a>
					</li>
				</ul>
			</div>
		</div>

		<!-- Bottom legal & back-to-top -->
		<div class="border-t border-white/[0.07] pt-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-[11px] font-mono uppercase tracking-[0.18em] text-brandMuted">
			<p>&copy; {currentYear} HorseMaster Prestige. {$t('footer.rights')}</p>

			<div class="flex items-center gap-6">
				<a href="/login" class="hover:text-brandLight transition-colors inline-flex items-center gap-2">
					<span class="text-brandAccent">/</span>
					<span>{$t('footer.admin')}</span>
				</a>

				<button
					type="button"
					onclick={scrollToTop}
					class="w-10 h-10 rounded-full bg-brandBlue text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,99,235,0.45)] hover:bg-brandAccent hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
					aria-label={$t('footer.scroll_top')}
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
					</svg>
				</button>
			</div>
		</div>
	</div>
</footer>
