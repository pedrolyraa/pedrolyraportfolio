<script lang="ts">
	interface Props {
		name: string;
	}

	let { name }: Props = $props();
</script>

<span
	class="inline-flex items-center rounded-full border border-dark-border bg-dark-surface px-3 py-1 text-sm font-medium text-gray-light transition-colors duration-200 hover:border-brand-accent hover:text-brand-accent"
>
	{name}
</span>
