<script lang="ts">
  import { t } from '$lib/i18n';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="about" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.about.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="max-w-3xl">
      <ScrollReveal>
        <p class="text-tbeige/80 text-base md:text-lg leading-relaxed mb-12">
          {$t.about.text}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div class="flex flex-wrap gap-8">
          <div class="text-center">
            <div class="font-heading text-3xl md:text-4xl font-bold text-torange">25+</div>
            <div class="text-tbeige/60 text-sm mt-1">{$t.about.stats.projects}</div>
          </div>
          <div class="text-center">
            <div class="font-heading text-3xl md:text-4xl font-bold text-torange">7+</div>
            <div class="text-tbeige/60 text-sm mt-1">{$t.about.stats.experience}</div>
          </div>
          <div class="text-center">
            <div class="flex items-center gap-2">
              <span class="text-2xl">&#x1f1e8;&#x1f1ed;</span>
              <span class="font-heading text-xl font-bold text-torange">{$t.about.stats.location}</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
