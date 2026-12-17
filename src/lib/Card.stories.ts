import type { Meta, StoryObj } from '@storybook/svelte-vite';
import { createRawSnippet } from 'svelte';
import Card from './Card.svelte';

const meta = {
	title: 'Components/Card',
	component: Card,
	args: {
		title: 'Recommended',
		children: createRawSnippet(() => ({ render: () => '<p>Three movies you may like.</p>' }))
	}
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithTitle: Story = {};
export const WithoutTitle: Story = { args: { title: '' } };
