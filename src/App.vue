<script setup lang="ts">
import MapView from './components/MapView.vue'
</script>

<template>
  <div class="page">
    <nav class="nav">
      <!-- back to the portfolio -->
      <a href="https://lunamooncraft.github.io/" class="home">~/alicia</a>
      <span aria-hidden="true">/</span>
      <span class="current">WebGIS Lab</span>
    </nav>

    <header class="head">
      <h2>What if you could ask the map instead of digging through layers?</h2>
      <p class="label">Experiment 01 (WIP)</p>
    </header>

    <main class="frame">
      <MapView />
    </main>
  </div>
</template>

<style scoped>
/* Page: nav, then experiment title, the framed map fills the rest */
.page {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 48px 48px;
}

.nav {
  height: 64px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--color-text-muted);
}

.home {
  color: var(--color-text);
  text-decoration: none;
}

.home:hover {
  text-decoration: underline;
}

.current {
  color: var(--color-text);
}

/* Question left, experiment label right, above the map (like a tile header) */
.head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 24px;
  padding: 8px 0 16px;
}

.label {
  margin: 0;
  flex-shrink: 0; /* the label never wraps, the question does */
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-geo-text);
}

h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 26px;
}

/* The frame around the map, same look as the portfolio tiles */
.frame {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-tile);
  overflow: hidden; /* clips the map corners to the radius */
}
</style>
