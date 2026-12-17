<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	type Props = HTMLInputAttributes & { label: string; error?: string };

	let { label, error = '', value = $bindable(''), ...rest }: Props = $props();

	const id = $props.id();
</script>

<div class="field">
	<label for={id}>{label}</label>
	<input
		{...rest}
		{id}
		bind:value
		aria-invalid={error ? true : undefined}
		aria-describedby={error ? `${id}-error` : undefined}
	/>
	{#if error}<p id="{id}-error" role="alert">{error}</p>{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: var(--sk-space-1);
		font: var(--sk-font-size) var(--sk-font);
		color: var(--sk-color-text);
	}
	input {
		padding: var(--sk-space-2) var(--sk-space-3);
		border: 1px solid var(--sk-color-border);
		border-radius: var(--sk-radius);
		font: inherit;
	}
	input:focus-visible {
		outline: 2px solid var(--sk-color-focus);
	}
	input[aria-invalid] {
		border-color: var(--sk-color-danger);
	}
	p {
		margin: 0;
		color: var(--sk-color-danger);
	}
</style>
