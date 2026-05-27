<script>
  import { createCar, updateCar, updateCarSpecs } from './api.js'

  let { car = null, onclose, onsaved } = $props()

  let isEdit = $derived(car !== null)

  let form = $state({
    make: car?.make ?? '',
    model: car?.model ?? '',
    year: car?.year ?? '',
    fuel_type: car?.fuel_type ?? '',
    transmission: car?.transmission ?? '',
    displacement_cc: car?.displacement_cc ?? '',
    cylinders: car?.cylinders ?? '',
    power_kw: car?.power_kw ?? '',
    torque_nm: car?.torque_nm ?? '',
  })

  let saving = $state(false)
  let error = $state('')

  async function save() {
    if (!form.make || !form.model || !form.year) {
      error = 'Make, model, and year are required.'
      return
    }

    saving = true
    error = ''

    try {
      const basic = {
        make: form.make,
        model: form.model,
        year: Number(form.year),
        fuel_type: form.fuel_type,
        transmission: form.transmission,
      }
      const specs = {
        displacement_cc: form.displacement_cc !== '' ? Number(form.displacement_cc) : null,
        cylinders: form.cylinders !== '' ? Number(form.cylinders) : null,
        power_kw: form.power_kw !== '' ? Number(form.power_kw) : null,
        torque_nm: form.torque_nm !== '' ? Number(form.torque_nm) : null,
      }

      if (isEdit) {
        await updateCar(car.id, basic)
        await updateCarSpecs(car.id, specs)
      } else {
        await createCar({ ...basic, ...specs })
      }

      onsaved()
    } catch (e) {
      error = e.message
    } finally {
      saving = false
    }
  }
</script>

<div
  class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
  onclick={onclose}
>
  <div
    class="bg-gray-800 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl"
    onclick={(e) => e.stopPropagation()}
  >
    <div class="h-1 bg-amber-500"></div>

    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-gray-100 text-lg font-semibold">
          {isEdit ? 'Edit Car' : 'Add Car'}
        </h2>
        <button
          onclick={onclose}
          class="text-gray-400 hover:text-gray-100 text-xl leading-none transition-colors"
        >&times;</button>
      </div>

      {#if error}
        <p class="text-red-400 text-sm mb-4 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          {error}
        </p>
      {/if}

      <div class="space-y-4">
        <p class="text-amber-500 text-xs font-semibold uppercase tracking-wider">Basic Info</p>
        <div class="grid grid-cols-2 gap-3">
          <input bind:value={form.make} placeholder="Make" class="input-field" />
          <input bind:value={form.model} placeholder="Model" class="input-field" />
          <input bind:value={form.year} placeholder="Year" type="number" min="1900" max="2099" class="input-field" />
          <select bind:value={form.fuel_type} class="input-field">
            <option value="">Fuel Type</option>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
            <option>Hybrid</option>
          </select>
          <select bind:value={form.transmission} class="input-field col-span-2">
            <option value="">Transmission</option>
            <option>Automatic</option>
            <option>Manual</option>
          </select>
        </div>

        <p class="text-amber-500 text-xs font-semibold uppercase tracking-wider pt-2">Engine Specs</p>
        <div class="grid grid-cols-2 gap-3">
          <input bind:value={form.displacement_cc} placeholder="Displacement (cc)" type="number" class="input-field" />
          <input bind:value={form.cylinders} placeholder="Cylinders" type="number" class="input-field" />
          <input bind:value={form.power_kw} placeholder="Power (kW)" type="number" step="0.01" class="input-field" />
          <input bind:value={form.torque_nm} placeholder="Torque (Nm)" type="number" step="0.01" class="input-field" />
        </div>
      </div>

      <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-700">
        <button
          onclick={onclose}
          class="px-4 py-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
        >Cancel</button>
        <button
          onclick={save}
          disabled={saving}
          class="px-5 py-2 bg-amber-500 text-gray-900 font-semibold rounded-lg text-sm hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Car'}
        </button>
      </div>
    </div>
  </div>
</div>
