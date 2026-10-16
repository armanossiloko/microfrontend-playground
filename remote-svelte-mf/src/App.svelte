<script>
  let page = 'home';
</script>

<div class="svelte-shell">
  <header class="svelte-header">
    <h1 class="svelte-title">Hello from Svelte 4</h1>
    <nav>
      <ul class="svelte-nav">
        <li><button class:active={page === 'home'} on:click={() => (page = 'home')}>Home</button></li>
        <li><button class:active={page === 'about'} on:click={() => (page = 'about')}>About</button></li>
      </ul>
    </nav>
  </header>

  <main class="svelte-main">
    {#if page === 'home'}
      <h1>Welcome to Svelte</h1>
      <p>This remote is a Svelte app exposed as a web component via Module Federation.</p>
      <span class="badge">Svelte 4</span>
    {:else}
      <h1>About</h1>
      <p>Previously this demo pointed at a hosted Azure build; it now runs locally in the monorepo.</p>
    {/if}
  </main>
</div>

<style>
  .svelte-shell {
    max-width: 900px;
    margin: 22px auto;
    padding: 0 16px;
    font-family: "Segoe UI", system-ui, sans-serif;
    color: #0f172a;
  }
  .svelte-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #fff;
    padding: 14px 16px;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
    border-top: 3px solid #ff3e00;
  }
  .svelte-title {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 600;
  }
  .svelte-nav {
    display: flex;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .svelte-nav button {
    border: 0;
    background: transparent;
    padding: 8px 12px;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
  }
  .svelte-nav button.active,
  .svelte-nav button:hover {
    background: rgba(255, 62, 0, 0.12);
    color: #ff3e00;
  }
  .svelte-main {
    margin-top: 16px;
    background: #fff;
    padding: 18px;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
    min-height: 200px;
  }
  .badge {
    display: inline-block;
    margin-top: 8px;
    padding: 4px 10px;
    border-radius: 999px;
    background: #ff3e00;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
  }
</style>
