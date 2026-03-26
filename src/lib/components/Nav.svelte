<script lang="ts">
  import { t, lang, toggleLang } from '$lib/i18n';

  let scrolled = $state(false);
  let mobileOpen = $state(false);

  const sections = ['services', 'projects', 'about', 'contact'] as const;

  function handleScroll() {
    scrolled = window.scrollY > window.innerHeight * 0.8;
  }

  function scrollTo(id: string) {
    mobileOpen = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<svelte:window onscroll={handleScroll} />

<nav
  class="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 {scrolled
    ? 'translate-y-0'
    : '-translate-y-full'}"
>
  <div class="bg-tblack/80 backdrop-blur-md border-b border-tbeige/10">
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
      <button
        onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        class="font-heading text-lg font-bold text-tbeige hover:text-torange transition-colors"
      >
        Thomas Miller
      </button>

      <div class="hidden md:flex items-center gap-8">
        {#each sections as section}
          <button
            onclick={() => scrollTo(section)}
            class="text-sm text-tbeige/70 hover:text-torange transition-colors"
          >
            {$t.nav[section]}
          </button>
        {/each}
        <button
          onclick={toggleLang}
          class="text-sm font-medium px-3 py-1 border border-tbeige/20 rounded-full text-tbeige/70 hover:text-torange hover:border-torange transition-colors"
        >
          {$lang === 'fr' ? 'EN' : 'FR'}
        </button>
      </div>

      <button
        class="md:hidden text-tbeige p-2"
        onclick={() => (mobileOpen = !mobileOpen)}
        aria-label="Menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          {#if mobileOpen}
            <path d="M6 18L18 6M6 6l12 12" />
          {:else}
            <path d="M4 6h16M4 12h16M4 18h16" />
          {/if}
        </svg>
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <div class="md:hidden bg-tblack/95 backdrop-blur-md border-b border-tbeige/10">
      <div class="px-6 py-4 flex flex-col gap-4">
        {#each sections as section}
          <button
            onclick={() => scrollTo(section)}
            class="text-left text-tbeige/70 hover:text-torange transition-colors"
          >
            {$t.nav[section]}
          </button>
        {/each}
        <button
          onclick={toggleLang}
          class="text-left text-sm font-medium text-tbeige/70 hover:text-torange transition-colors"
        >
          {$lang === 'fr' ? 'English' : 'Français'}
        </button>
      </div>
    </div>
  {/if}
</nav>
