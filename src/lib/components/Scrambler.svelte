<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { gsap } from 'gsap';
  import { TextPlugin } from 'gsap/TextPlugin';

  interface Props {
    phrases: string[];
  }

  let { phrases }: Props = $props();

  let el: HTMLSpanElement | undefined = $state();
  let orangeEl: HTMLSpanElement | undefined = $state();
  let timeline: gsap.core.Timeline | undefined;

  onMount(() => {
    gsap.registerPlugin(TextPlugin);
    if (!el || !orangeEl) return;

    timeline = gsap.timeline({ repeat: -1 });

    for (const phrase of phrases) {
      const match = phrase.match(/^(.*?)\{(.+?)\}(.*)$/);
      if (match) {
        const [, before, highlighted, after] = match;
        timeline
          .to(el, { duration: 0.6, text: before, ease: 'none' }, '+=2')
          .to(orangeEl, { duration: 0.6, text: highlighted, ease: 'none' }, '<')
          .set({}, {}, '+=2');
        if (after) {
          timeline.to(el, { duration: 0.3, text: before + after, ease: 'none' }, '<+=0.6');
        }
      } else {
        timeline
          .to(orangeEl, { duration: 0.1, text: '', ease: 'none' })
          .to(el, { duration: 0.8, text: phrase, ease: 'none' }, '<')
          .set({}, {}, '+=2');
      }
    }
  });

  onDestroy(() => {
    timeline?.kill();
  });
</script>

<span class="inline">
  <span bind:this={el}></span><span bind:this={orangeEl} class="text-torange"></span>
</span>
