<script lang="ts">
  import { onMount } from 'svelte';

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
  let activeId = $state('about');
  let expandedFolders = $state<Record<string, boolean>>({ experiments: true });

  function toggleFolder(id: string) {
    expandedFolders[id] = !expandedFolders[id];
  }

  function selectFile(id: string) {
    activeId = id;
    // Experiment sub-items scroll to the experiments section
    const scrollTarget = id.startsWith('exp-') ? 'experiments' : id;
    const el = document.getElementById(scrollTarget);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    // Dispatch event so MobileNav can close
    window.dispatchEvent(new CustomEvent('file-selected'));
  }

  onMount(() => {
    const handler = (e: CustomEvent<{ id: string }>) => {
      const sectionId = e.detail.id;
      // If experiments section is active and we had a specific experiment selected, keep it
      if (sectionId === 'experiments' && activeId.startsWith('exp-')) return;
      activeId = sectionId;
    };
    window.addEventListener('active-section', handler as EventListener);
    return () => window.removeEventListener('active-section', handler as EventListener);
  });
</script>

<nav class="file-tree" aria-label="File tree navigation">
  <ul class="list-none p-0 m-0">
    {#each items as item}
      {#if item.type === 'folder'}
        <li>
          <button
            class="tree-folder"
            class:expanded={expandedFolders[item.id]}
            onclick={() => toggleFolder(item.id)}
            aria-expanded={expandedFolders[item.id]}
          >
            <svg class="tree-icon chevron" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg class="tree-icon folder" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M1.5 3A1.5 1.5 0 013 1.5h3.146a.5.5 0 01.354.146l1 1H13A1.5 1.5 0 0114.5 4.5v8A1.5 1.5 0 0113 14H3A1.5 1.5 0 011.5 12.5V3z"/>
            </svg>
            <span>{item.name}</span>
          </button>
          {#if expandedFolders[item.id] && item.children}
            <ul class="list-none p-0 m-0 ml-4">
              {#each item.children as child}
                <li>
                  <button
                    class="tree-file"
                    class:active={activeId === child.id}
                    onclick={() => selectFile(child.id)}
                  >
                    <svg class="tree-icon file" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1.5 1.5 0 00-.44-1.06L10.44 1.44A1.5 1.5 0 009.378 1H3.5z"/>
                    </svg>
                    <span>{child.name}</span>
                  </button>
                </li>
              {/each}
            </ul>
          {/if}
        </li>
      {:else}
        <li>
          <button
            class="tree-file"
            class:active={activeId === item.id}
            onclick={() => selectFile(item.id)}
          >
            <svg class="tree-icon file" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1.5 1.5 0 00-.44-1.06L10.44 1.44A1.5 1.5 0 009.378 1H3.5z"/>
            </svg>
            <span>{item.name}</span>
          </button>
        </li>
      {/if}
    {/each}
  </ul>
</nav>

<style>
  .file-tree {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    padding: 0.75rem 0;
    user-select: none;
  }

  .tree-file,
  .tree-folder {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 4px 12px;
    border: none;
    border-left: 2px solid transparent;
    background: none;
    color: var(--text-secondary);
    cursor: pointer;
    font-family: inherit;
    font-size: inherit;
    text-align: left;
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  }

  .tree-file:hover,
  .tree-folder:hover {
    background-color: var(--bg-surface-hover);
    color: var(--text-primary);
  }

  .tree-file.active {
    background-color: var(--bg-surface);
    color: var(--accent);
    border-left-color: var(--accent);
  }

  .tree-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }

  .tree-icon.chevron {
    width: 12px;
    height: 12px;
    transition: transform 150ms ease;
  }

  .tree-folder.expanded .chevron {
    transform: rotate(90deg);
  }

  .tree-icon.folder {
    color: var(--accent);
  }

  .tree-icon.file {
    color: var(--text-muted);
  }

  .tree-file.active .tree-icon.file {
    color: var(--accent);
  }
</style>
