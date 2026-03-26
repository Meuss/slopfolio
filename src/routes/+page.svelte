<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import { lang, toggleLang } from '$lib/i18n';
</script>

<svelte:head>
  <title>Thomas Miller | Développeur web freelance</title>
</svelte:head>

<button
  onclick={toggleLang}
  class="fixed top-6 right-6 z-50 text-sm font-medium px-3 py-1 border border-tbeige/20 rounded-full text-tbeige/70 hover:text-torange hover:border-torange transition-colors"
>
  {$lang === 'fr' ? 'EN' : 'FR'}
</button>

<Hero />
