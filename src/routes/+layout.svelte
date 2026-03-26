<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Nav />
<div class="min-h-screen bg-tblack text-tbeige">
  {@render children()}
</div>
<Footer />
