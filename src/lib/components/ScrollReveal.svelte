<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
    delay?: number;
    threshold?: number;
  }

  let { children, delay = 0, threshold = 0.1 }: Props = $props();

  let el: HTMLDivElement | undefined = $state();
  let visible = $state(false);

  $effect(() => {
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      visible = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => observer.disconnect();
  });
</script>

<div
  bind:this={el}
  class="transition-all duration-700 ease-out"
  style:opacity={visible ? 1 : 0}
  style:transform={visible ? 'translateY(0)' : 'translateY(30px)'}
  style:transition-delay="{delay}ms"
>
  {@render children()}
</div>
