<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLButtonAttributes & {
		variant?: 'primary' | 'secondary' | 'danger';
		loading?: boolean;
		children: Snippet;
	};

	let {
		variant = 'primary',
		loading = false,
		disabled = false,
		type = 'button',
		children,
		...rest
	}: Props = $props();
</script>

<button {...rest} {type} class={variant} disabled={disabled || loading} aria-busy={loading}>
	{@render children()}
	{#if loading}<span class="spinner" aria-hidden="true"></span>{/if}
</button>

<style>
	button {
		display: inline-flex;
		align-items: center;
		gap: var(--sk-space-2);
		padding: var(--sk-space-2) var(--sk-space-4);
		border: 1px solid transparent;
		border-radius: var(--sk-radius);
		font: var(--sk-font-size) var(--sk-font);
		cursor: pointer;
	}
	.primary {
		background: var(--sk-color-primary);
		color: var(--sk-color-on-primary);
	}
	.primary:hover:enabled {
		background: var(--sk-color-primary-hover);
	}
	.secondary {
		background: var(--sk-color-surface);
		border-color: var(--sk-color-border);
		color: var(--sk-color-text);
	}
	.danger {
		background: var(--sk-color-danger);
		color: var(--sk-color-on-primary);
	}
	.danger:hover:enabled {
		background: var(--sk-color-danger-hover);
	}
	button:focus-visible {
		outline: 2px solid var(--sk-color-focus);
		outline-offset: 2px;
	}
	button:disabled {
		cursor: not-allowed;
		opacity: 0.55;
	}
	.spinner {
		width: 0.9em;
		height: 0.9em;
		border: 2px solid currentColor;
		border-right-color: transparent;
		border-radius: 50%;
		animation: spin 0.7s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.spinner {
			animation-duration: 3s;
		}
	}
</style>
