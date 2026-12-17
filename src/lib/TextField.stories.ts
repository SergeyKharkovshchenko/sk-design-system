import type { Meta, StoryObj } from '@storybook/svelte-vite';
import TextField from './TextField.svelte';

const meta = {
	title: 'Components/TextField',
	component: TextField,
	args: { label: 'Movie title', placeholder: 'The Matrix' }
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { value: 'Pulp Fiction' } };
export const WithError: Story = { args: { error: 'No movie has this title.' } };
