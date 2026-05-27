<script>
  let { cars, onedit, ondelete } = $props()
</script>

{#if cars.length === 0}
  <p class="text-gray-500 text-sm px-4 py-4">No cars found.</p>
{:else}
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-gray-700 text-gray-400 text-xs uppercase tracking-wider">
          <th class="text-left py-3 px-4">Make</th>
          <th class="text-left py-3 px-4">Model</th>
          <th class="text-left py-3 px-4">Year</th>
          <th class="text-left py-3 px-4">Fuel</th>
          <th class="text-left py-3 px-4">Transmission</th>
          <th class="text-left py-3 px-4">Power</th>
          <th class="text-right py-3 px-4">Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each cars as car}
          <tr class="border-b border-gray-700/50 border-l-2 border-l-transparent hover:border-l-amber-500 hover:bg-gray-700/40 transition-colors">
            <td class="py-3 px-4 text-gray-100 font-medium">{car.make}</td>
            <td class="py-3 px-4 text-gray-100">{car.model}</td>
            <td class="py-3 px-4 text-gray-300">{car.year}</td>
            <td class="py-3 px-4 text-gray-300">{car.fuel_type ?? '—'}</td>
            <td class="py-3 px-4 text-gray-300">{car.transmission ?? '—'}</td>
            <td class="py-3 px-4 text-amber-500">{car.power_kw ? `${car.power_kw} kW` : '—'}</td>
            <td class="py-3 px-4 text-right space-x-2 whitespace-nowrap">
              <button
                onclick={() => onedit(car)}
                class="text-amber-500 hover:text-amber-400 text-xs px-2 py-1 border border-amber-500/30 hover:border-amber-500 rounded transition-colors"
              >Edit</button>
              <button
                onclick={() => ondelete(car)}
                class="text-red-400 hover:text-red-300 text-xs px-2 py-1 border border-red-500/20 hover:border-red-400 rounded transition-colors"
              >Delete</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}
