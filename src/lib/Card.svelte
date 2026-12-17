<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title = '', children }: { title?: string; children: Snippet } = $props();
</script>

<section>
	{#if title}<h2>{title}</h2>{/if}
	{@render children()}
</section>

<style>
	section {
		padding: var(--sk-space-4);
		border: 1px solid var(--sk-color-border);
		border-radius: calc(var(--sk-radius) * 2);
		background: var(--sk-color-surface);
		color: var(--sk-color-text);
		font: var(--sk-font-size) var(--sk-font);
	}
	h2 {
		margin: 0 0 var(--sk-space-3);
		font-size: 1rem;
	}
</style>
