<script lang="ts">
	import { fade, fly, slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { PUBLIC_WEB3FORMS_ACCESS_KEY } from '$env/static/public';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import SEO from '$lib/components/SEO.svelte';
	import { getServiceById } from '$lib/data/services';
	import { toast } from '$lib/toast.svelte';
	import { locale, t } from 'svelte-i18n';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let botcheck = $state(false);
	let selectedServiceId = $state<string | null>(page.url.searchParams.get('service'));

	let isSubmitting = $state(false);
	let isSuccess = $state(false);
	let submittedName = $state('');
	let statusMessage = $state('');
	let copiedEmail = $state(false);
	let errors = $state({ name: '', email: '', message: '' });

	let selectedService = $derived(getServiceById(selectedServiceId));
	let selectedServiceTitle = $derived(
		selectedService
			? $locale === 'en'
				? selectedService.title_en
				: selectedService.title
			: ''
	);

	// XSS-safe template splitting for contact.success_msg (avoids injecting raw user name into @html)
	let successLines = $derived.by(() => {
		const raw = $t('contact.success_msg', { values: { name: '%%NAME%%' } });
		return raw.split(/<br\s*\/?>/i).map((line) => line.split('%%NAME%%'));
	});

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText('info@horsemaster.hr');
			copiedEmail = true;
			toast.add('toast.email_copied', 'success');
			setTimeout(() => (copiedEmail = false), 2500);
		} catch {
			// ignore clipboard error on restricted origins
		}
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (botcheck) return;

		isSubmitting = true;
		statusMessage = '';
		errors = { name: '', email: '', message: '' };

		if (name.trim().length < 2) errors.name = $t('errors_form.name_short');
		if (!emailRegex.test(email.trim())) errors.email = $t('errors_form.email_invalid');
		if (message.trim().length < 10) errors.message = $t('errors_form.msg_short');

		if (errors.name || errors.email || errors.message) {
			isSubmitting = false;
			statusMessage = $t('errors_form.form_invalid');
			return;
		}

		try {
			const subject = selectedServiceTitle
				? `Prestige Inquiry (${selectedServiceTitle}): ${name.trim()}`
				: `Prestige Inquiry: ${name.trim()}`;

			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: PUBLIC_WEB3FORMS_ACCESS_KEY,
					name: name.trim(),
					email: email.trim(),
					message: message.trim(),
					service: selectedServiceTitle || undefined,
					from_name: 'Horse Master Prestige',
					subject,
					botcheck
				})
			});

			const result = await response.json();

			if (result.success) {
				submittedName = name.trim();
				isSuccess = true;
				name = '';
				email = '';
				message = '';
				selectedServiceId = null;
			} else {
				statusMessage = result.message || $t('errors_form.network_error');
			}
		} catch {
			statusMessage = $t('errors_form.network_error');
		} finally {
			isSubmitting = false;
		}
	}
</script>

<SEO title={$t('contact.page_title')} description={$t('footer.description')} />

<section class="relative z-10 min-h-screen bg-brandDark pt-32 sm:pt-40 pb-24 px-6">
	<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
		<!-- Left Column: Editorial Heading + Direct Contact Info -->
		<div class="lg:col-span-5 space-y-10">
			<div>
				<span class="text-brandAccent font-mono text-xs uppercase tracking-[0.35em] block mb-4">
					{$t('contact.header_tag')}
				</span>
				<h1 class="font-display text-6xl sm:text-7xl font-semibold tracking-tight leading-[0.95] text-brandLight">
					{$t('contact.header_title')}
					<span class="block italic text-brandAccent blue-glow mt-1">
						{$t('contact.header_highlight')}
					</span>
				</h1>
			</div>

			<div class="surface-card rounded-[2rem] p-7 sm:p-8 space-y-6">
				<span class="font-mono text-[11px] uppercase tracking-[0.25em] text-brandAccent block">
					{$t('contact.direct_label')}
				</span>

				<div class="space-y-4 text-sm">
					<div class="flex items-center gap-4">
						<div class="w-10 h-10 rounded-xl bg-brandBlue/15 border border-brandBlue/25 flex items-center justify-center text-brandAccent shrink-0">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.7" aria-hidden="true">
								<rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
								<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
							</svg>
						</div>
						<div>
							<p class="font-semibold text-brandLight tracking-wide">A&amp;P CONSULTING</p>
							<p class="text-brandMuted text-xs">{$t('footer.location')}</p>
						</div>
					</div>

					<a
						href="tel:+385911355169"
						class="flex items-center gap-4 text-brandMuted hover:text-brandLight transition-colors group"
					>
						<div class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-brandBlue/40 flex items-center justify-center text-brandAccent shrink-0 transition-colors">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.7" aria-hidden="true">
								<path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
							</svg>
						</div>
						<span class="font-medium">+385 91 135 5169</span>
					</a>

					<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
						<a
							href="mailto:info@horsemaster.hr"
							class="flex items-center gap-4 text-brandMuted hover:text-brandLight transition-colors group min-w-0"
						>
							<div class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-brandBlue/40 flex items-center justify-center text-brandAccent shrink-0 transition-colors">
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.7" aria-hidden="true">
									<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
								</svg>
							</div>
							<span class="font-medium break-all sm:break-normal">info@horsemaster.hr</span>
						</a>

						<button
							type="button"
							onclick={copyEmail}
							class="self-start sm:self-auto shrink-0 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:border-brandBlue/50 hover:bg-brandBlue/15 text-[11px] font-semibold text-brandMuted hover:text-brandLight transition-colors"
						>
							{copiedEmail ? $t('contact.email_copied') : $t('contact.copy_email')}
						</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Right Column: Obsidian Glass Inquiry Form -->
		<div class="lg:col-span-7">
			<div class="surface-glass p-7 sm:p-10 md:p-12 rounded-[2.5rem] relative overflow-hidden">
				<button
					type="button"
					onclick={() => goto('/')}
					class="absolute top-6 right-6 p-2.5 bg-white/[0.05] hover:bg-white/[0.12] rounded-full text-brandMuted hover:text-brandLight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandAccent"
					aria-label={$t('contact.aria_close')}
				>
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>

				{#if isSuccess}
					<div
						in:fly={{ y: 20, duration: 500, easing: quintOut }}
						class="text-center py-8 flex flex-col items-center"
					>
						<div class="flex items-center justify-center h-20 w-20 rounded-full bg-brandBlue/15 border border-brandBlue/30 mb-6">
							<svg class="h-10 w-10 text-brandAccent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 13l4 4L19 7" />
							</svg>
						</div>

						<h2 class="font-display text-4xl sm:text-5xl font-semibold italic text-brandLight mb-4">
							{$t('contact.success_title')}
						</h2>

						<p class="text-brandMuted text-base sm:text-lg leading-relaxed mb-8">
							{#each successLines as segments, lineIdx (lineIdx)}
								{#if lineIdx > 0}<br />{/if}
								{#each segments as seg, segIdx (segIdx)}
									{#if segIdx > 0}<strong class="text-brandLight font-semibold">{submittedName}</strong>{/if}{seg}
								{/each}
							{/each}
						</p>

						<button type="button" onclick={() => goto('/')} class="btn-primary w-full">
							{$t('contact.btn_back')}
						</button>

						<button
							type="button"
							onclick={() => (isSuccess = false)}
							class="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brandMuted hover:text-brandAccent transition-colors"
						>
							{$t('contact.btn_new')}
						</button>
					</div>
				{:else}
					<form onsubmit={handleSubmit} novalidate class="space-y-6 pt-2" in:fade={{ duration: 200 }}>
						{#if selectedService}
							<div
								transition:slide
								class="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-brandBlue/10 border border-brandBlue/30"
							>
								<div class="min-w-0">
									<span class="block font-mono text-[10px] uppercase tracking-[0.2em] text-brandAccent">
										{$t('contact.selected_service')}
									</span>
									<span class="block text-sm font-semibold text-brandLight truncate">
										{selectedServiceTitle}
									</span>
								</div>
								<button
									type="button"
									onclick={() => (selectedServiceId = null)}
									class="shrink-0 text-xs font-semibold text-brandMuted hover:text-brandLight px-2.5 py-1 rounded-lg hover:bg-white/10 transition-colors"
								>
									{$t('contact.clear_service')}
								</button>
							</div>
						{/if}

						{#if statusMessage}
							<div
								transition:slide
								role="alert"
								class="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold text-center"
							>
								{statusMessage}
							</div>
						{/if}

						<input type="checkbox" name="botcheck" class="hidden" tabindex="-1" bind:checked={botcheck} />

						<div>
							<label
								for="contact_name"
								class="block font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brandMuted mb-2.5"
							>
								{$t('contact.label_name')}
							</label>
							<input
								type="text"
								id="contact_name"
								bind:value={name}
								required
								aria-invalid={errors.name ? 'true' : undefined}
								aria-describedby={errors.name ? 'contact_name_error' : undefined}
								autocomplete="name"
								placeholder=" "
								class="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 text-base text-brandLight placeholder:text-brandMuted/40 outline-none focus:border-brandBlue focus:bg-white/[0.07] transition-all"
							/>
							{#if errors.name}
								<p id="contact_name_error" transition:slide class="text-xs text-red-400 mt-2 font-medium">{errors.name}</p>
							{/if}
						</div>

						<div>
							<label
								for="contact_email"
								class="block font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brandMuted mb-2.5"
							>
								{$t('contact.label_email')}
							</label>
							<input
								type="email"
								id="contact_email"
								bind:value={email}
								required
								aria-invalid={errors.email ? 'true' : undefined}
								aria-describedby={errors.email ? 'contact_email_error' : undefined}
								autocomplete="email"
								placeholder=" "
								class="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 text-base text-brandLight placeholder:text-brandMuted/40 outline-none focus:border-brandBlue focus:bg-white/[0.07] transition-all"
							/>
							{#if errors.email}
								<p id="contact_email_error" transition:slide class="text-xs text-red-400 mt-2 font-medium">{errors.email}</p>
							{/if}
						</div>

						<div>
							<label
								for="contact_message"
								class="block font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brandMuted mb-2.5"
							>
								{$t('contact.label_message')}
							</label>
							<textarea
								id="contact_message"
								rows="4"
								bind:value={message}
								required
								aria-invalid={errors.message ? 'true' : undefined}
								aria-describedby={errors.message ? 'contact_message_error' : undefined}
								placeholder=" "
								class="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 text-base text-brandLight placeholder:text-brandMuted/40 outline-none focus:border-brandBlue focus:bg-white/[0.07] transition-all resize-y"
							></textarea>
							{#if errors.message}
								<p id="contact_message_error" transition:slide class="text-xs text-red-400 mt-2 font-medium">{errors.message}</p>
							{/if}
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							class="btn-primary w-full py-5 disabled:opacity-50"
						>
							<span>{isSubmitting ? $t('contact.btn_sending') : $t('contact.btn_send')}</span>
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6" />
							</svg>
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>
