<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Fluid from '$lib/components/Fluid.svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Fluid />
<Nav />
<div class="min-h-screen bg-transparent text-tbeige">
  {@render children()}
</div>
<Footer />
