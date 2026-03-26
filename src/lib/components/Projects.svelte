<script lang="ts">
  import { t, lang } from '$lib/i18n';
  import { projects, agencyLabels } from '$lib/data/projects';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="projects" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.projects.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each projects as project, i}
        <ScrollReveal delay={(i % 3) * 100}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            class="group block bg-tgray rounded-xl p-6 border border-tbeige/5 hover:border-torange/30 hover:scale-[1.02] transition-all duration-300"
          >
            <h3 class="font-heading text-lg font-bold text-tbeige group-hover:text-torange transition-colors mb-1">
              {project.name}
            </h3>
            <p class="text-torange/60 text-xs mb-3">
              {agencyLabels[project.agency][$lang]}
            </p>
            <p class="text-tbeige/50 text-sm">
              {$t.projects.description_placeholder}
            </p>
          </a>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>
