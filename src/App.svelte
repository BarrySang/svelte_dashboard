<script>
  import { onMount } from 'svelte'
  import { getCars, deleteCar } from './lib/api.js'
  import StatsBar from './lib/StatsBar.svelte'
  import CarTable from './lib/CarTable.svelte'
  import CarModal from './lib/CarModal.svelte'

  let cars = $state([])
  let loading = $state(true)
  let fetchError = $state('')
  let searchQuery = $state('')
  let modalOpen = $state(false)
  let editCar = $state(null)

  let recentCars = $derived(cars.slice(0, 5))
  let searchResults = $derived(
    searchQuery.trim() === ''
      ? []
      : cars.filter(c =>
          `${c.make} ${c.model} ${c.year}`.toLowerCase().includes(searchQuery.toLowerCase())
        )
  )

  async function load() {
    try {
      loading = true
      fetchError = ''
      cars = await getCars()
    } catch (e) {
      fetchError = e.message
    } finally {
      loading = false
    }
  }

  onMount(load)

  function openCreate() {
    editCar = null
    modalOpen = true
  }

  function openEdit(car) {
    editCar = car
    modalOpen = true
  }

  function closeModal() {
    modalOpen = false
    editCar = null
  }

  async function handleSaved() {
    closeModal()
    await load()
  }

  async function handleDelete(car) {
    if (!confirm(`Delete ${car.year} ${car.make} ${car.model}?`)) return
    try {
      await deleteCar(car.id)
      await load()
    } catch (e) {
      alert(`Delete failed: ${e.message}`)
    }
  }
</script>

<div class="min-h-screen bg-gray-900 text-gray-100">
  <header class="border-b border-gray-700 px-6 py-4 flex items-center justify-between">
    <div>
      <h1 class="text-xl font-bold text-gray-100 tracking-tight">cars-dashboard</h1>
      <p class="text-gray-500 text-xs mt-0.5">Powered by Flask API</p>
    </div>
    <button
      onclick={openCreate}
      class="px-4 py-2 bg-amber-500 text-gray-900 font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors"
    >+ Add Car</button>
  </header>

  <main class="max-w-6xl mx-auto px-6 py-8 space-y-10">
    {#if loading}
      <p class="text-gray-500 text-sm">Loading cars...</p>
    {:else if fetchError}
      <div class="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-red-400 text-sm">
        Failed to load: {fetchError}
      </div>
    {:else}
      <StatsBar {cars} />

      <section>
        <h2 class="text-gray-300 font-semibold mb-4 text-sm uppercase tracking-wider">Recent Cars</h2>
        <div class="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
          <CarTable cars={recentCars} onedit={openEdit} ondelete={handleDelete} />
        </div>
      </section>

      <section>
        <h2 class="text-gray-300 font-semibold mb-4 text-sm uppercase tracking-wider">Search Cars</h2>
        <div class="relative mb-4">
          <input
            bind:value={searchQuery}
            placeholder="Search by make, model, or year..."
            class="input-field pl-10"
          />
          <svg
            class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </div>

        {#if searchQuery.trim() !== ''}
          <div class="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
            {#if searchResults.length === 0}
              <p class="text-gray-500 text-sm px-4 py-4">No results for "{searchQuery}".</p>
            {:else}
              <CarTable cars={searchResults} onedit={openEdit} ondelete={handleDelete} />
            {/if}
          </div>
        {/if}
      </section>
    {/if}
  </main>
</div>

{#if modalOpen}
  <CarModal car={editCar} onclose={closeModal} onsaved={handleSaved} />
{/if}
