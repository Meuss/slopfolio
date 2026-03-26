<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';
  import Fluid from '$lib/components/Fluid.svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Fluid />
<div class="min-h-screen bg-transparent text-tbeige">
  {@render children()}
</div>
