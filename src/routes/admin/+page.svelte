<script lang="ts">
	import { onDestroy } from 'svelte';
	import { fade, fly, scale, slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { dndzone } from 'svelte-dnd-action';
	import { invalidateAll } from '$app/navigation';
	import ConfirmModal from '$lib/components/ConfirmModal.svelte';
	import RichEditor from '$lib/components/RichEditor.svelte';
	import { compressImage } from '$lib/ImageUtils';
	import { setAppLocale } from '$lib/i18n';
	import { supabase } from '$lib/supabase';
	import { toast } from '$lib/toast.svelte';
	import type { GalleryImage, NewsPost } from '$lib/types';
	import { locale, t } from 'svelte-i18n';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let activeTab = $state<'gallery' | 'news'>('gallery');
	let currentLocale = $derived<'hr' | 'en'>($locale === 'en' ? 'en' : 'hr');

	// Global confirm modal state
	let uploadProgress = $state(0);
	let confirmShow = $state(false);
	let confirmTitle = $state('');
	let confirmMessage = $state('');
	let confirmAction = $state<() => void>(() => {});

	// Gallery form state
	let uploading = $state(false);
	let title = $state('');
	let titleEn = $state('');
	let description = $state('');
	let descriptionEn = $state('');
	let file = $state<File | null>(null);
	let previewUrl = $state<string | null>(null);
	let galleryFileInput = $state<HTMLInputElement | undefined>(undefined);

	// News form state
	let newsTitle = $state('');
	let newsTitleEn = $state('');
	let newsContent = $state('');
	let newsContentEn = $state('');
	let newsFile = $state<File | null>(null);
	let newsPreviewUrl = $state<string | null>(null);
	let newsFileInput = $state<HTMLInputElement | undefined>(undefined);
	let newsLoading = $state(false);
	let editingId = $state<string | null>(null);
	let editorKey = $state(0);

	const flipDurationMs = 250;
	type AdminGalleryItem = GalleryImage & { id: string };
	let galleryItems = $state<AdminGalleryItem[]>([]);

	$effect(() => {
		galleryItems = [...(data.photos as AdminGalleryItem[])].sort(
			(a, b) => (a.display_order ?? 999999) - (b.display_order ?? 999999)
		);
	});

	function revokeBlobUrl(url: string | null) {
		if (url && url.startsWith('blob:')) {
			URL.revokeObjectURL(url);
		}
	}

	onDestroy(() => {
		revokeBlobUrl(previewUrl);
		revokeBlobUrl(newsPreviewUrl);
	});

	function sanitizeBaseName(originalName: string): string {
		const withoutExt = originalName.replace(/\.[^/.]+$/, '');
		const cleaned = withoutExt.replace(/[^a-zA-Z0-9_-]/g, '_');
		return cleaned || 'image';
	}

	function extractStoragePath(imageUrl: string): string | null {
		const marker = '/storage/v1/object/public/photos/';
		const idx = imageUrl.indexOf(marker);
		if (idx !== -1) {
			return decodeURIComponent(imageUrl.slice(idx + marker.length).split('?')[0]);
		}
		const fallback = imageUrl.split('/').pop()?.split('?')[0];
		return fallback ? decodeURIComponent(fallback) : null;
	}

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, '').trim();
	}

	async function refreshData() {
		await invalidateAll();
	}

	function openConfirm(titleKey: string, messageKey: string, action: () => void) {
		confirmTitle = $t(titleKey);
		confirmMessage = $t(messageKey);
		confirmAction = action;
		confirmShow = true;
	}

	function handleFileChange(e: Event) {
		const target = e.target as HTMLInputElement;
		if (target.files && target.files.length > 0) {
			revokeBlobUrl(previewUrl);
			file = target.files[0];
			previewUrl = URL.createObjectURL(file);
		}
	}

	function handleNewsFileChange(e: Event) {
		const target = e.target as HTMLInputElement;
		if (target.files && target.files.length > 0) {
			revokeBlobUrl(newsPreviewUrl);
			newsFile = target.files[0];
			newsPreviewUrl = URL.createObjectURL(newsFile);
		}
	}

	function removeNewsImage() {
		revokeBlobUrl(newsPreviewUrl);
		newsPreviewUrl = null;
		newsFile = null;
		if (newsFileInput) {
			newsFileInput.value = '';
		}
	}

	async function uploadPhoto() {
		if (!file) {
			toast.add('toast.required', 'error');
			return;
		}

		uploading = true;
		uploadProgress = 8;
		toast.add('toast.uploading', 'info');

		let interval: ReturnType<typeof setInterval> | undefined;
		try {
			const compressedBlob = await compressImage(file);

			interval = setInterval(() => {
				if (uploadProgress < 90) {
					uploadProgress += Math.random() * 8;
				}
			}, 220);

			const fileName = `${Date.now()}-${sanitizeBaseName(file.name)}.jpg`;

			const { error: storageError } = await supabase.storage
				.from('photos')
				.upload(fileName, compressedBlob, { contentType: 'image/jpeg' });

			if (storageError) throw storageError;

			const {
				data: { publicUrl }
			} = supabase.storage.from('photos').getPublicUrl(fileName);

			const { error: dbError } = await supabase.from('gallery').insert([
				{
					image_url: publicUrl,
					title: title.trim(),
					title_en: titleEn.trim(),
					description: description.trim(),
					description_en: descriptionEn.trim(),
					display_order: galleryItems.length
				}
			]);

			if (dbError) throw dbError;

			uploadProgress = 100;
			toast.add('toast.gallery_saved', 'success');
			resetForm();
			await refreshData();
		} catch (err) {
			console.error(err);
			toast.add('toast.error_baza', 'error');
		} finally {
			if (interval !== undefined) clearInterval(interval);
			setTimeout(() => {
				uploading = false;
				uploadProgress = 0;
			}, 500);
		}
	}

	async function deletePhoto(id: string, imageUrl: string) {
		try {
			const storagePath = extractStoragePath(imageUrl);
			if (storagePath) {
				const { error: storageError } = await supabase.storage.from('photos').remove([storagePath]);
				if (storageError) throw storageError;
			}
			const { error: dbError } = await supabase.from('gallery').delete().eq('id', id);
			if (dbError) throw dbError;

			toast.add('toast.gallery_deleted', 'success');
			await refreshData();
		} catch (err) {
			console.error(err);
			toast.add('toast.error_baza', 'error');
		}
	}

	function resetForm() {
		title = '';
		titleEn = '';
		description = '';
		descriptionEn = '';
		file = null;
		revokeBlobUrl(previewUrl);
		previewUrl = null;
		if (galleryFileInput) {
			galleryFileInput.value = '';
		}
	}

	async function uploadNews() {
		if (!newsTitle.trim() || !stripHtml(newsContent)) {
			toast.add('toast.required', 'error');
			return;
		}
		newsLoading = true;

		try {
			let finalImageUrl = newsPreviewUrl;
			if (newsFile) {
				const compressedBlob = await compressImage(newsFile);
				const fileName = `news/${Date.now()}-${sanitizeBaseName(newsFile.name)}.jpg`;

				const { error: storageError } = await supabase.storage
					.from('photos')
					.upload(fileName, compressedBlob, { contentType: 'image/jpeg' });
				if (storageError) throw storageError;

				const { data: urlData } = supabase.storage.from('photos').getPublicUrl(fileName);
				finalImageUrl = urlData.publicUrl;
			}

			const payload = {
				title: newsTitle.trim(),
				title_en: newsTitleEn.trim(),
				content: newsContent,
				content_en: newsContentEn,
				image_url: finalImageUrl
			};

			if (editingId) {
				const { error: updateError } = await supabase
					.from('updates')
					.update(payload)
					.eq('id', editingId);
				if (updateError) throw updateError;
				toast.add('toast.news_updated', 'success');
			} else {
				const { error: insertError } = await supabase.from('updates').insert([payload]);
				if (insertError) throw insertError;
				toast.add('toast.news_saved', 'success');
			}

			resetNewsForm();
			await refreshData();
		} catch (err) {
			console.error(err);
			toast.add('toast.error_baza', 'error');
		} finally {
			newsLoading = false;
		}
	}

	async function deleteNews(id: string, imageUrl: string | null) {
		try {
			if (imageUrl) {
				const storagePath = extractStoragePath(imageUrl);
				if (storagePath) {
					const pathWithPrefix = storagePath.startsWith('news/') ? storagePath : `news/${storagePath}`;
					const { error: storageError } = await supabase.storage
						.from('photos')
						.remove([pathWithPrefix]);
					if (storageError) throw storageError;
				}
			}
			const { error: dbError } = await supabase.from('updates').delete().eq('id', id);
			if (dbError) throw dbError;

			toast.add('toast.news_deleted', 'success');
			if (editingId === id) {
				resetNewsForm();
			}
			await refreshData();
		} catch (err) {
			console.error(err);
			toast.add('toast.error_baza', 'error');
		}
	}

	function editNews(post: NewsPost) {
		activeTab = 'news';
		editingId = post.id;
		newsTitle = post.title;
		newsTitleEn = post.title_en || '';
		newsContent = post.content;
		newsContentEn = post.content_en || '';
		revokeBlobUrl(newsPreviewUrl);
		newsFile = null;
		newsPreviewUrl = post.image_url;
		editorKey++;
		setTimeout(() => {
			document.getElementById('news-form-container')?.scrollIntoView({ behavior: 'smooth' });
		}, 50);
	}

	function resetNewsForm() {
		editingId = null;
		newsTitle = '';
		newsTitleEn = '';
		newsContent = '';
		newsContentEn = '';
		newsFile = null;
		revokeBlobUrl(newsPreviewUrl);
		newsPreviewUrl = null;
		if (newsFileInput) {
			newsFileInput.value = '';
		}
		editorKey++;
	}

	async function handleLogout() {
		await supabase.auth.signOut();
		window.location.href = '/login';
	}

	function handleDndConsider(e: CustomEvent<{ items: AdminGalleryItem[] }>) {
		galleryItems = e.detail.items;
	}

	async function handleDndFinalize(e: CustomEvent<{ items: AdminGalleryItem[] }>) {
		galleryItems = e.detail.items;
		toast.add('toast.uploading', 'info');

		try {
			const results = await Promise.all(
				galleryItems.map((item, index) =>
					supabase.from('gallery').update({ display_order: index }).eq('id', item.id)
				)
			);

			const failed = results.find((r) => r.error);
			if (failed?.error) throw failed.error;

			toast.add('toast.saved', 'success');
		} catch (err) {
			console.error(err);
			toast.add('admin.save_order_error', 'error');
		}
	}
</script>

<svelte:head>
	<title>Admin | HorseMaster</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-brandDark text-brandLight font-sans pb-24 relative" in:fade={{ duration: 250 }}>
	<!-- Sticky Studio Header -->
	<nav class="bg-brandDark/85 backdrop-blur-xl border-b border-white/[0.08] px-6 py-4 sticky top-0 z-50">
		<div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
			<div class="flex items-center gap-3">
				<span class="w-2 h-2 rounded-full bg-brandBlue shadow-[0_0_10px_rgba(59,130,246,0.9)]"></span>
				<h1 class="text-base sm:text-lg font-extrabold tracking-[0.2em] uppercase">
					HORSE<span class="text-brandAccent">MASTER</span>
					<span class="text-brandMuted font-mono ml-3 text-[11px] tracking-[0.25em] border-l border-white/10 pl-3 font-medium">
						Admin
					</span>
				</h1>
			</div>

			<div class="flex items-center gap-3 sm:gap-5">
				<div class="surface-card inline-flex items-center p-1 rounded-full" role="group" aria-label={$t('nav.switch_lang')}>
					<button
						type="button"
						onclick={() => setAppLocale('hr')}
						class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors {currentLocale ===
						'hr'
							? 'bg-brandBlue text-white'
							: 'text-brandMuted hover:text-brandLight'}"
					>
						HR
					</button>
					<button
						type="button"
						onclick={() => setAppLocale('en')}
						class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors {currentLocale ===
						'en'
							? 'bg-brandBlue text-white'
							: 'text-brandMuted hover:text-brandLight'}"
					>
						EN
					</button>
				</div>

				<a
					href="/"
					class="text-xs font-semibold uppercase tracking-[0.18em] text-brandMuted hover:text-brandLight transition-colors inline-flex items-center gap-2"
				>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
						/>
					</svg>
					<span class="hidden sm:inline">{$t('admin.nav_site')}</span>
				</a>

				<button
					type="button"
					onclick={handleLogout}
					class="text-xs font-semibold uppercase tracking-[0.18em] text-red-400/80 hover:text-red-400 transition-colors inline-flex items-center gap-2"
					aria-label={$t('admin.nav_logout')}
				>
					<span>{$t('admin.nav_logout')}</span>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
						/>
					</svg>
				</button>
			</div>
		</div>
	</nav>

	<div class="max-w-7xl mx-auto px-6 pt-8 space-y-10 relative z-10">
		<!-- Studio Workspace Switcher -->
		<div class="inline-flex items-center gap-2 p-1.5 rounded-full surface-card">
			<button
				type="button"
				onclick={() => (activeTab = 'gallery')}
				class="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all {activeTab ===
				'gallery'
					? 'bg-brandBlue text-white shadow-[0_6px_20px_rgba(37,99,235,0.4)]'
					: 'text-brandMuted hover:text-brandLight'}"
			>
				{$t('admin.tab_gallery')} ({galleryItems.length})
			</button>
			<button
				type="button"
				onclick={() => (activeTab = 'news')}
				class="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all {activeTab ===
				'news'
					? 'bg-brandBlue text-white shadow-[0_6px_20px_rgba(37,99,235,0.4)]'
					: 'text-brandMuted hover:text-brandLight'}"
			>
				{$t('admin.tab_news')} ({data.newsPosts.length})
			</button>
		</div>

		{#if activeTab === 'gallery'}
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-10" in:fade={{ duration: 200 }}>
				<!-- New Photo Form -->
				<div class="lg:col-span-4">
					<div class="surface-glass rounded-[2rem] p-7 space-y-6 lg:sticky lg:top-24">
						<h2 class="font-display text-3xl font-semibold italic text-brandLight">
							{$t('admin.gallery_new')}
						</h2>

						<div class="space-y-4">
							<div class="grid grid-cols-2 gap-3">
								<div class="space-y-1.5">
									<label
										for="img-title-hr"
										class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
									>
										{$t('admin.label_title_hr')}
									</label>
									<input
										id="img-title-hr"
										type="text"
										bind:value={title}
										class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brandBlue transition-colors text-brandLight"
										placeholder="..."
									/>
								</div>
								<div class="space-y-1.5">
									<label
										for="img-title-en"
										class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
									>
										{$t('admin.label_title_en')}
									</label>
									<input
										id="img-title-en"
										type="text"
										bind:value={titleEn}
										class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brandBlue transition-colors text-brandLight"
										placeholder="..."
									/>
								</div>
							</div>

							<div class="space-y-1.5">
								<label
									for="img-desc-hr"
									class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
								>
									{$t('admin.label_desc_hr')}
								</label>
								<textarea
									id="img-desc-hr"
									bind:value={description}
									class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brandBlue transition-colors text-brandLight h-20 resize-none"
									placeholder="..."
								></textarea>
							</div>

							<div class="space-y-1.5">
								<label
									for="img-desc-en"
									class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
								>
									{$t('admin.label_desc_en')}
								</label>
								<textarea
									id="img-desc-en"
									bind:value={descriptionEn}
									class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brandBlue transition-colors text-brandLight h-20 resize-none"
									placeholder="..."
								></textarea>
							</div>

							<input
								id="image-upload"
								bind:this={galleryFileInput}
								type="file"
								onchange={handleFileChange}
								accept="image/*"
								class="hidden"
							/>
							<label
								for="image-upload"
								class="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-white/15 rounded-2xl cursor-pointer bg-white/[0.02] hover:bg-brandBlue/10 hover:border-brandBlue/40 transition-all overflow-hidden"
							>
								{#if previewUrl}
									<img src={previewUrl} alt="Preview" class="w-full h-full object-cover" />
								{:else}
									<span class="font-mono text-[11px] font-medium text-brandMuted uppercase tracking-widest text-center px-4">
										{$t('admin.label_photo_req')}
									</span>
								{/if}
							</label>

							{#if uploading}
								<div class="w-full bg-white/10 h-1.5 rounded-full overflow-hidden" transition:slide>
									<div
										class="bg-brandBlue h-full transition-all duration-300"
										style="width: {uploadProgress}%"
									></div>
								</div>
							{/if}

							<button
								type="button"
								onclick={uploadPhoto}
								disabled={uploading}
								class="btn-primary w-full py-4 disabled:opacity-40"
							>
								{uploading ? '...' : $t('admin.btn_publish')}
							</button>
						</div>
					</div>
				</div>

				<!-- Active Gallery & DnD -->
				<div class="lg:col-span-8 space-y-6">
					<div class="flex flex-wrap items-center justify-between gap-4">
						<h2 class="text-lg font-bold uppercase tracking-[0.2em] text-brandLight flex items-center gap-3">
							<span>{$t('admin.gallery_active')}</span>
							<span class="text-xs font-mono bg-brandBlue/15 border border-brandBlue/30 text-brandAccent px-3 py-0.5 rounded-full">
								{galleryItems.length}
							</span>
						</h2>
						<p class="font-mono text-[11px] text-brandMuted">
							{$t('admin.drag_hint')}
						</p>
					</div>

					<div
						use:dndzone={{ items: galleryItems, flipDurationMs }}
						onconsider={handleDndConsider}
						onfinalize={handleDndFinalize}
						class="grid grid-cols-2 sm:grid-cols-3 gap-5 min-h-[200px]"
					>
						{#each galleryItems as p, idx (p.id)}
							<div
								class="group relative aspect-square rounded-[1.75rem] overflow-hidden surface-card cursor-grab active:cursor-grabbing"
								in:scale={{ duration: 350, start: 0.95, easing: quintOut }}
							>
								<img
									src={p.image_url}
									alt={p.title}
									class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
								/>
								<div class="absolute inset-0 bg-gradient-to-t from-brandDark/85 via-transparent to-transparent pointer-events-none"></div>

								<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brandDark/70 border border-white/10 font-mono text-[10px] text-brandLight pointer-events-none">
									#{(idx + 1).toString().padStart(2, '0')}
								</span>

								{#if p.title}
									<p class="absolute bottom-3 left-3 right-3 text-xs font-semibold text-brandLight truncate pointer-events-none">
										{p.title}
									</p>
								{/if}

								<button
									type="button"
									onclick={() => openConfirm('modal.title', 'modal.message', () => deletePhoto(p.id, p.image_url))}
									class="absolute top-3 right-3 bg-red-600 hover:bg-red-500 text-white p-2.5 rounded-xl sm:opacity-0 sm:group-hover:opacity-100 transition-all shadow-xl"
									aria-label={$t('admin.btn_delete')}
									title={$t('admin.btn_delete')}
								>
									<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
										/>
									</svg>
								</button>
							</div>
						{/each}
					</div>
				</div>
			</div>
		{:else}
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-10" in:fade={{ duration: 200 }}>
				<!-- News Editor Form -->
				<div id="news-form-container" class="lg:col-span-6 scroll-mt-24">
					<div class="surface-glass rounded-[2rem] p-7 sm:p-9 space-y-6">
						<div class="flex items-center justify-between gap-4">
							<h2 class="font-display text-3xl font-semibold italic text-brandLight">
								{editingId ? $t('admin.news_edit') : $t('admin.news_new')}
							</h2>
							{#if editingId}
								<button
									type="button"
									onclick={resetNewsForm}
									class="text-xs font-semibold text-red-400 hover:text-red-300 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20"
								>
									{$t('admin.cancel_edit')}
								</button>
							{/if}
						</div>

						<div class="space-y-6">
							<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div class="space-y-1.5">
									<label
										for="news-title-hr-input"
										class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
									>
										{$t('admin.label_title_hr')} *
									</label>
									<input
										id="news-title-hr-input"
										type="text"
										bind:value={newsTitle}
										class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3.5 text-sm text-brandLight outline-none focus:border-brandBlue transition-colors"
										placeholder="..."
									/>
								</div>
								<div class="space-y-1.5">
									<label
										for="news-title-en-input"
										class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]"
									>
										{$t('admin.label_title_en')}
									</label>
									<input
										id="news-title-en-input"
										type="text"
										bind:value={newsTitleEn}
										class="w-full bg-white/[0.04] border border-white/10 rounded-xl p-3.5 text-sm text-brandLight outline-none focus:border-brandBlue transition-colors"
										placeholder="..."
									/>
								</div>
							</div>

							<div class="space-y-2">
								<span class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]">
									{$t('admin.label_content_hr')} *
								</span>
								{#key editorKey}
									<RichEditor bind:value={newsContent} />
								{/key}
							</div>

							<div class="space-y-2">
								<span class="block font-mono text-[10px] font-medium text-brandMuted uppercase tracking-[0.2em]">
									{$t('admin.label_content_en')}
								</span>
								{#key editorKey}
									<RichEditor bind:value={newsContentEn} />
								{/key}
							</div>

							<!-- News image picker with external remove button (does not trigger file dialog) -->
							<div class="relative">
								<input
									id="news-upload"
									bind:this={newsFileInput}
									type="file"
									onchange={handleNewsFileChange}
									accept="image/*"
									class="hidden"
								/>
								<label
									for="news-upload"
									class="relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/15 rounded-2xl cursor-pointer bg-white/[0.02] hover:bg-brandBlue/10 hover:border-brandBlue/40 transition-all overflow-hidden"
								>
									{#if newsPreviewUrl}
										<img src={newsPreviewUrl} alt="Preview" class="w-full h-full object-cover" />
									{:else}
										<span class="font-mono text-[11px] font-medium text-brandMuted uppercase tracking-widest">
											{$t('admin.label_photo_opt')}
										</span>
									{/if}
								</label>

								{#if newsPreviewUrl}
									<button
										type="button"
										onclick={removeNewsImage}
										class="absolute top-3 right-3 bg-red-600 hover:bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-10 transition-colors"
										aria-label={$t('admin.btn_delete')}
									>
										&times;
									</button>
								{/if}
							</div>

							<div class="flex gap-3">
								<button
									type="button"
									onclick={uploadNews}
									disabled={newsLoading}
									class="btn-primary flex-grow py-4 disabled:opacity-40"
								>
									{newsLoading ? '...' : $t('admin.btn_save')}
								</button>
								{#if editingId}
									<button
										type="button"
										onclick={resetNewsForm}
										class="px-5 rounded-full bg-red-500/15 text-red-400 border border-red-500/25 hover:bg-red-500 hover:text-white transition-colors"
										aria-label={$t('admin.cancel_edit')}
									>
										&times;
									</button>
								{/if}
							</div>
						</div>
					</div>
				</div>

				<!-- News Archive List -->
				<div class="lg:col-span-6 space-y-6">
					<h2 class="text-lg font-bold uppercase tracking-[0.2em] text-brandLight">
						{$t('admin.news_archive')}
					</h2>

					<div class="space-y-4">
						{#each data.newsPosts as post (post.id)}
							<div
								class="group surface-card p-6 rounded-[1.75rem] flex flex-col sm:flex-row gap-5 items-start hover:border-brandBlue/40 transition-colors"
								in:fly={{ x: 16, duration: 300 }}
							>
								{#if post.image_url}
									<img
										src={post.image_url}
										alt={post.title}
										class="w-full sm:w-28 h-28 rounded-2xl object-cover shrink-0 opacity-80 group-hover:opacity-100 transition-opacity"
									/>
								{/if}
								<div class="flex-grow min-w-0 space-y-3 text-left w-full">
									<div class="flex justify-between items-center gap-3">
										<time class="font-mono text-[11px] text-brandAccent uppercase tracking-widest">
											{new Date(post.created_at).toLocaleDateString('hr-HR')}
										</time>
										<div class="flex items-center gap-4">
											<button
												type="button"
												onclick={() => editNews(post)}
												class="text-brandMuted font-semibold text-xs uppercase hover:text-brandAccent tracking-wider transition-colors"
											>
												{$t('admin.btn_edit')}
											</button>
											<button
												type="button"
												onclick={() => openConfirm('modal.title', 'modal.message', () => deleteNews(post.id, post.image_url))}
												class="text-red-400/75 font-semibold text-xs uppercase hover:text-red-400 tracking-wider transition-colors"
											>
												{$t('admin.btn_delete')}
											</button>
										</div>
									</div>
									<h3 class="font-display text-2xl font-semibold italic text-brandLight leading-tight">
										{post.title}
									</h3>
									<p class="text-xs font-mono text-brandMuted truncate">
										{post.title_en || '—'}
									</p>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		{/if}
	</div>

	<ConfirmModal
		bind:show={confirmShow}
		title={confirmTitle}
		message={confirmMessage}
		onConfirm={confirmAction}
	/>
</div>
