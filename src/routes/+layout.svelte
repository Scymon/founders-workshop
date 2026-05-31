<script>
  import '../app.css';
  import { onMount } from 'svelte';
  import { currentView, ventures, founder, navigateTo, showToast, toast } from '$lib/stores.js';
  import { getDb } from '$lib/db.js';
  import { getAllVentures, getFounderProfile } from '$lib/db.js';
  import { computeLevel, levelProgress, xpForLevel, COMPETENCY_LABELS } from '$lib/engine.js';
  import TopBar from '$lib/components/TopBar.svelte';
  import Sidebar from '$lib/components/Sidebar.svelte';
  import Toast from '$lib/components/Toast.svelte';

  let { children } = $props();
  let ready = $state(false);

  onMount(async () => {
    try {
      await getDb();
      const [vs, fp] = await Promise.all([getAllVentures(), getFounderProfile()]);
      ventures.set(vs);
      founder.set(fp);
      ready = true;
    } catch (e) {
      console.error('DB init failed', e);
    }
  });
</script>

{#if ready}
  <div class="app-shell">
    <TopBar />
    <div class="app-body">
      <Sidebar />
      <main class="app-main">
        {@render children()}
      </main>
    </div>
  </div>
  <Toast />
{:else}
  <div class="loading">
    <div class="loading-inner">
      <div class="font-display text-2xl text-[var(--color-accent)]">Founder's Workshop</div>
      <div class="text-sm text-[var(--color-muted)] mt-2">Initializing workspace…</div>
    </div>
  </div>
{/if}

<style>
  .app-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
    background: var(--color-bg);
  }
  .app-body {
    display: flex;
    flex: 1;
    overflow: hidden;
  }
  .app-main {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem;
    background: rgba(0,0,0,0.2);
  }
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: var(--color-bg);
  }
  .loading-inner { text-align: center; }
</style>
