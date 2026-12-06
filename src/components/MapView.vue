<script setup lang="ts">
/** A single MapLibre map with a dark basemap. */
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { Map, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
// MapLibre loads a web worker from next to its own file. After Vite bundles
// the code that file is gone, so we tell MapLibre where Vite put the worker.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

setWorkerUrl(workerUrl)

const container = useTemplateRef<HTMLDivElement>('container')
let map: Map | undefined

onMounted(() => {
  map = new Map({
    container: container.value!,
    // Free dark basemap from CARTO, no API key needed
    style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    center: [11.425, 48.765], // Ingolstadt (lon, lat)
    zoom: 12,
  })
})

// Free the WebGL context when the component goes away
onBeforeUnmount(() => map?.remove())
</script>

<template>
  <div ref="container" class="map" />
</template>

<style scoped>
.map {
  width: 100%;
  height: 100%;
}
</style>
