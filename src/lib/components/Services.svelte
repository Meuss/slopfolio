<script lang="ts">
  import { t } from '$lib/i18n';
  import { services } from '$lib/data/services';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="services" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.services.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each services as service, i}
        <ScrollReveal delay={i * 100}>
          <div class="group bg-tgray rounded-xl p-6 border border-tbeige/5 hover:border-torange/30 transition-all duration-300">
            <div class="flex items-start gap-4">
              <div class="shrink-0 w-10 h-10 text-torange/70 group-hover:text-torange transition-colors">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d={service.icon} />
                </svg>
              </div>
              <div>
                <h3 class="font-heading text-lg font-bold mb-1 text-tbeige group-hover:text-torange transition-colors">
                  {$t.services.items[service.key].title}
                </h3>
                <p class="text-tbeige/60 text-sm leading-relaxed">
                  {$t.services.items[service.key].description}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>
