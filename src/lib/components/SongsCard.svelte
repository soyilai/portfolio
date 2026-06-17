<script lang="ts">
  import TiltCard from './TiltCard.svelte';
  import { Music } from '@lucide/svelte';

  let songs = $state([
    { title: 'Al Despertar', artist: 'Rayito Colombiano' },
    { title: 'El Afilador', artist: 'Grupo Carabo' },
    { title: 'Hola', artist: 'Miranda!' },
    { title: 'Por Amarte Así', artist: 'Cristian Castro' },
  ]);

  let playingIndex = $state(-1);

  function toggleSong(i: number) {
    playingIndex = playingIndex === i ? -1 : i;
  }
</script>

<TiltCard class="bg-gradient-to-br from-green-600 to-emerald-700 text-white border-emerald-800 h-full">
  <div class="flex items-start justify-between mb-3">
    <div class="flex items-center gap-2">
      <Music size={24} class="animate-bob" />
      <span class="text-sm font-semibold opacity-80">Favorite songs</span>
    </div>
    <div class="flex items-end gap-0.5 h-6">
      {#if playingIndex >= 0}
        {#each [1,2,3,4,5] as _}
          <div class="w-1 bg-white/60 rounded-full eq-bar" style="height: 100%"></div>
        {/each}
      {/if}
    </div>
  </div>

  <div class="space-y-1.5">
    {#each songs as song, i}
      <button
        onclick={() => toggleSong(i)}
        class="w-full flex items-center gap-3 p-2 rounded-lg transition-colors {playingIndex === i ? 'bg-white/15' : 'hover:bg-white/10'}"
      >
        <span class="w-6 flex justify-center shrink-0">
          {#if playingIndex === i}
            <Music size={18} class="animate-bob" />
          {:else}
            <span class="text-xs font-mono opacity-60">{String(i + 1).padStart(2, '0')}</span>
          {/if}
        </span>
        <div class="text-left">
          <p class="text-sm font-medium">{song.title}</p>
          <p class="text-xs opacity-60">{song.artist}</p>
        </div>
      </button>
    {/each}
  </div>
</TiltCard>
