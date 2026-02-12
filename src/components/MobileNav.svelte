<script lang="ts">
  import { onMount } from 'svelte';
  import FileTree from './FileTree.svelte';

  interface TreeItem {
    id: string;
    name: string;
    type: 'file' | 'folder';
    children?: TreeItem[];
  }

  interface Props {
    items: TreeItem[];
  }

  let { items }: Props = $props();
  let open = $state(false);

  function toggle() {
    open = !open;
  }

  function close() {
    open = false;
  }

  onMount(() => {
    const handler = () => close();
    window.addEventListener('file-selected', handler);

    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', keyHandler);

    return () => {
      window.removeEventListener('file-selected', handler);
      window.removeEventListener('keydown', keyHandler);
    };
  });
</script>

<div class="mobile-nav lg:hidden">
  <button class="hamburger" onclick={toggle} aria-label="Toggle navigation" aria-expanded={open}>
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      {#if open}
        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
      {:else}
        <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"/>
      {/if}
    </svg>
  </button>

  {#if open}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="drawer-overlay" onclick={close} onkeydown={(e) => e.key === 'Enter' && close()}></div>
    <aside class="drawer" role="navigation">
      <div class="drawer-header">
        <span class="drawer-title">Explorer</span>
      </div>
      <FileTree {items} />
    </aside>
  {/if}
</div>

<style>
  .hamburger {
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 6px;
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--bg-surface);
    color: var(--text-secondary);
    cursor: pointer;
  }

  .hamburger:hover {
    background: var(--bg-surface-hover);
    color: var(--text-primary);
  }

  .hamburger svg {
    width: 20px;
    height: 20px;
  }

  .drawer-overlay {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.5);
  }

  .drawer {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 45;
    width: 260px;
    background: var(--bg);
    border-right: 1px solid var(--border);
    overflow-y: auto;
    animation: slide-in 200ms ease-out;
  }

  .drawer-header {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  @keyframes slide-in {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  }
</style>
