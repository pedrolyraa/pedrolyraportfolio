<script lang="ts">
	interface Props {
		value: string;
		label: string;
	}

	let { value, label }: Props = $props();
</script>

<div class="rounded-xl border border-dark-border bg-dark-surface p-6 text-center">
	<p class="text-4xl font-bold text-brand-accent">{value}</p>
	<p class="mt-1 text-sm text-gray-text">{label}</p>
</div>
