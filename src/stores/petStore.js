import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  createPet as createPetRequest,
  deletePet as deletePetRequest,
  getPet,
  getPets,
  updatePet as updatePetRequest,
} from '@/services/petApi'

export const usePetStore = defineStore('pets', () => {
  const pets = ref([])
  const isLoading = ref(false)
  const errorMessage = ref('')
  const deletingId = ref(null)

  const petCount = computed(() => pets.value.length)

  async function fetchPets() {
    isLoading.value = true
    errorMessage.value = ''

    try {
      const data = await getPets()
      pets.value = Array.isArray(data) ? data : []
    } catch (error) {
      errorMessage.value = 'Data hewan belum dapat dimuat. Isi VITE_API_URL dengan endpoint MockAPI terlebih dahulu.'
      console.error(error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  async function fetchPet(id) {
    return getPet(id)
  }

  async function addPet(pet) {
    const createdPet = await createPetRequest(pet)
    pets.value = [createdPet, ...pets.value]
    return createdPet
  }

  async function editPet(id, pet) {
    const updatedPet = await updatePetRequest(id, pet)
    const index = pets.value.findIndex((item) => item.id === id)
    if (index !== -1) pets.value[index] = updatedPet
    return updatedPet
  }

  async function removePet(id) {
    deletingId.value = id
    try {
      await deletePetRequest(id)
      pets.value = pets.value.filter((item) => item.id !== id)
    } finally {
      deletingId.value = null
    }
  }

  return {
    pets,
    petCount,
    isLoading,
    errorMessage,
    deletingId,
    fetchPets,
    fetchPet,
    addPet,
    editPet,
    removePet,
  }
})
