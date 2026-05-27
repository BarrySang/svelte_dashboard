<script>
  let { cars } = $props()

  let stats = $derived([
    { label: 'Total Cars', value: cars.length },
    { label: 'Petrol', value: cars.filter(c => c.fuel_type?.toLowerCase() === 'petrol').length },
    { label: 'Diesel', value: cars.filter(c => c.fuel_type?.toLowerCase() === 'diesel').length },
    { label: 'Automatic', value: cars.filter(c => c.transmission?.toLowerCase() === 'automatic').length },
    { label: 'Manual', value: cars.filter(c => c.transmission?.toLowerCase() === 'manual').length },
  ])
</script>

<div class="flex gap-3 flex-wrap">
  {#each stats as stat}
    <div class="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 flex flex-col min-w-[90px]">
      <span class="text-amber-500 text-2xl font-bold leading-none">{stat.value}</span>
      <span class="text-gray-400 text-xs mt-1.5">{stat.label}</span>
    </div>
  {/each}
</div>
