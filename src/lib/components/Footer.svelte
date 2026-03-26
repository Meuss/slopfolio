<script lang="ts">
  import { t } from '$lib/i18n';

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<footer class="border-t border-tbeige/10 py-8 px-6">
  <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
    <p class="text-tbeige/40 text-sm">
      &copy; {new Date().getFullYear()} Thomas Miller. {$t.footer.rights}.
    </p>

    <button
      onclick={scrollToTop}
      class="text-tbeige/40 hover:text-torange text-sm transition-colors flex items-center gap-1"
    >
      {$t.footer.back_to_top}
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
  </div>
</footer>
