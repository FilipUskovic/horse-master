<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { Editor } from '@tiptap/core';
	import Link from '@tiptap/extension-link';
	import StarterKit from '@tiptap/starter-kit';
	import { t } from 'svelte-i18n';

	let { value = $bindable('') } = $props();

	let element = $state<HTMLElement>();
	let editor = $state<Editor>();
	let editorTick = $state(0);

	let showLinkInput = $state(false);
	let linkUrl = $state('');

	onMount(() => {
		editor = new Editor({
			element,
			extensions: [
				// Link is configured below; StarterKit would register it a second time
				StarterKit.configure({ link: false }),
				Link.configure({
					openOnClick: false,
					autolink: true,
					HTMLAttributes: {
						rel: 'noopener noreferrer',
						target: '_blank'
					}
				})
			],
			content: value,
			editorProps: {
				attributes: {
					class:
						'prose prose-invert prose-sm sm:prose-base max-w-none focus:outline-none min-h-[160px] text-brandLight p-5'
				}
			},
			onTransaction: () => {
				editorTick++;
			},
			onSelectionUpdate: () => {
				editorTick++;
			},
			onUpdate: ({ editor: ed }) => {
				const html = ed.getHTML();
				if (html !== value) {
					value = html;
				}
			}
		});
	});

	$effect(() => {
		if (editor && !(editor.isEmpty && !value) && value !== editor.getHTML()) {
			editor.commands.setContent(value);
		}
	});

	onDestroy(() => {
		if (editor) {
			editor.destroy();
		}
	});

	function isActive(type: string, opts?: Record<string, unknown>) {
		void editorTick;
		return editor?.isActive(type, opts)
			? 'bg-brandBlue text-white shadow-[0_0_12px_rgba(37,99,235,0.45)]'
			: 'hover:bg-white/[0.08] text-brandMuted hover:text-brandLight';
	}

	function toggleLinkPanel() {
		if (!editor) return;
		if (editor.isActive('link')) {
			editor.chain().focus().unsetLink().run();
			showLinkInput = false;
			linkUrl = '';
			return;
		}
		linkUrl = editor.getAttributes('link').href || 'https://';
		showLinkInput = !showLinkInput;
	}

	function applyLink() {
		if (!editor) return;
		const trimmed = linkUrl.trim();
		if (!trimmed) {
			editor.chain().focus().unsetLink().run();
		} else {
			editor.chain().focus().setLink({ href: trimmed }).run();
		}
		showLinkInput = false;
		linkUrl = '';
	}
</script>

<div
	style="--placeholder-text: '{$t('editor.placeholder')}';"
	class="border border-white/10 rounded-2xl bg-brandSurface/70 overflow-hidden focus-within:border-brandBlue/60 transition-colors duration-300"
>
	{#if editor}
		<div class="flex flex-wrap items-center gap-1.5 p-2.5 border-b border-white/[0.08] bg-white/[0.02]">
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBold().run()}
				class="w-9 h-9 rounded-xl transition-all flex items-center justify-center font-bold text-sm {isActive(
					'bold'
				)}"
				aria-label={$t('editor.bold')}
				title={$t('editor.bold')}
			>
				B
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleItalic().run()}
				class="w-9 h-9 rounded-xl transition-all flex items-center justify-center italic font-serif text-sm {isActive(
					'italic'
				)}"
				aria-label={$t('editor.italic')}
				title={$t('editor.italic')}
			>
				I
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleStrike().run()}
				class="w-9 h-9 rounded-xl transition-all flex items-center justify-center line-through text-sm {isActive(
					'strike'
				)}"
				aria-label={$t('editor.strike')}
				title={$t('editor.strike')}
			>
				S
			</button>

			<div class="w-px h-5 bg-white/10 mx-1"></div>

			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
				class="px-2.5 h-9 rounded-xl transition-all flex items-center justify-center text-xs font-bold uppercase {isActive(
					'heading',
					{ level: 2 }
				)}"
				aria-label={$t('editor.h2')}
				title={$t('editor.h2')}
			>
				H2
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
				class="px-2.5 h-9 rounded-xl transition-all flex items-center justify-center text-xs font-bold uppercase {isActive(
					'heading',
					{ level: 3 }
				)}"
				aria-label={$t('editor.h3')}
				title={$t('editor.h3')}
			>
				H3
			</button>

			<div class="w-px h-5 bg-white/10 mx-1"></div>

			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleBulletList().run()}
				class="px-2.5 h-9 rounded-xl transition-all flex items-center justify-center text-[11px] font-semibold {isActive(
					'bulletList'
				)}"
				aria-label={$t('editor.list')}
				title={$t('editor.list')}
			>
				• {$t('editor.list')}
			</button>
			<button
				type="button"
				onclick={() => editor?.chain().focus().toggleOrderedList().run()}
				class="px-2.5 h-9 rounded-xl transition-all flex items-center justify-center text-[11px] font-semibold {isActive(
					'orderedList'
				)}"
				aria-label={$t('editor.ordered_list')}
				title={$t('editor.ordered_list')}
			>
				1. {$t('editor.list')}
			</button>

			<button
				type="button"
				onclick={toggleLinkPanel}
				class="w-9 h-9 rounded-xl transition-all flex items-center justify-center {isActive(
					'link'
				)}"
				aria-label="Link"
				title="Link"
			>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
					/>
				</svg>
			</button>
		</div>

		{#if showLinkInput}
			<div class="flex items-center gap-2 p-2.5 border-b border-white/[0.08] bg-brandElevated/80">
				<input
					type="url"
					bind:value={linkUrl}
					placeholder="https://..."
					onkeydown={(e) => {
						if (e.key === 'Enter') {
							e.preventDefault();
							applyLink();
						}
					}}
					class="flex-1 bg-brandDark/70 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-brandLight outline-none focus:border-brandBlue"
				/>
				<button
					type="button"
					onclick={applyLink}
					class="px-3 py-1.5 rounded-xl bg-brandBlue text-white text-xs font-semibold"
				>
					OK
				</button>
			</div>
		{/if}
	{/if}

	<div bind:this={element} class="bg-transparent"></div>
</div>

<style>
	:global(.tiptap:focus) {
		outline: none;
	}

	:global(.tiptap > p:only-child:has(> br.ProseMirror-trailingBreak:only-child)::before) {
		content: var(--placeholder-text);
		float: left;
		color: rgba(152, 162, 179, 0.45);
		pointer-events: none;
		height: 0;
	}
</style>
