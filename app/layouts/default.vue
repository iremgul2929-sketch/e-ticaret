<template>
  <div style="min-height: 100vh; background-color: #f9fafb;">
    <header style="background-color: white; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; z-index: 50;">
      <div style="max-width: 1280px; margin: 0 auto; padding: 0 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; height: 64px;">
          <NuxtLink to="/" style="font-size: 20px; font-weight: 700; color: #111827; text-decoration: none;">
            E Ticaret
          </NuxtLink>

          <nav style="display: flex; align-items: center; gap: 16px;">
            <NuxtLink to="/" style="display: flex; align-items: center; gap: 8px; color: #4b5563; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: background-color 0.2s, color 0.2s;" onmouseover="this.style.backgroundColor='#f3f4f6';this.style.color='#111827'" onmouseout="this.style.backgroundColor='transparent';this.style.color='#4b5563'">
              <span style="font-size: 18px;">🏠</span>
              <span style="font-size: 14px; font-weight: 500;">Ana Sayfa</span>
            </NuxtLink>

            <NuxtLink to="/urunler" style="display: flex; align-items: center; gap: 8px; color: #4b5563; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: background-color 0.2s, color 0.2s;" onmouseover="this.style.backgroundColor='#f3f4f6';this.style.color='#111827'" onmouseout="this.style.backgroundColor='transparent';this.style.color='#4b5563'">
              <span style="font-size: 18px;">📦</span>
              <span style="font-size: 14px; font-weight: 500;">Ürünler</span>
            </NuxtLink>

            <div style="position: relative;" id="kategori-dropdown">
              <button 
                @click="toggleDropdown"
                style="display: flex; align-items: center; gap: 8px; color: #4b5563; background: none; border: none; padding: 8px 12px; border-radius: 8px; cursor: pointer; transition: background-color 0.2s, color 0.2s; font-size: 14px; font-weight: 500;" 
                onmouseover="this.style.backgroundColor='#f3f4f6';this.style.color='#111827'" 
                onmouseout="this.style.backgroundColor='transparent';this.style.color='#4b5563'"
              >
                <span style="font-size: 18px;">🗂️</span>
                <span>Kategoriler</span>
                <span style="font-size: 12px; transition: transform 0.2s;" :style="showCategories ? 'transform: rotate(180deg);' : ''">▼</span>
              </button>

             
              <div v-show="showCategories" style="position: absolute; top: 100%; left: 0; margin-top: 8px; background: white; border: 1px solid #e5e7eb; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); min-width: 280px; max-height: 400px; overflow-y: auto; padding: 8px 0; z-index: 100;">
                <div style="padding: 12px 16px; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">
                  Kategoriler
                </div>
                <NuxtLink 
                  v-for="cat in categoryItems" 
                  :key="cat.to"
                  :to="cat.to"
                  @click="showCategories = false"
                  style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; color: #374151; text-decoration: none; font-size: 14px; transition: background-color 0.15s, color 0.15s, padding-left 0.15s;" 
                  onmouseover="this.style.backgroundColor='#f3f4f6';this.style.color='#2563eb';this.style.paddingLeft='20px'" 
                  onmouseout="this.style.backgroundColor='transparent';this.style.color='#374151';this.style.paddingLeft='16px'"
                >
                  <span style="font-size: 16px;">🏷️</span>
                  <span style="font-weight: 500;">{{ cat.label }}</span>
                </NuxtLink>
              </div>
            </div>

            <NuxtLink to="/sepet" style="display: flex; align-items: center; gap: 8px; color: #4b5563; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: background-color 0.2s, color 0.2s; position: relative;" onmouseover="this.style.backgroundColor='#f3f4f6';this.style.color='#111827'" onmouseout="this.style.backgroundColor='transparent';this.style.color='#4b5563'">
              <span style="font-size: 18px;">🛒</span>
              <span style="font-size: 14px; font-weight: 500;">Sepet</span>
              <span v-if="cartStore.totalItems > 0" style="position: absolute; top: 4px; right: 4px; background: #2563eb; color: white; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 10px; min-width: 18px; text-align: center;">
                {{ cartStore.totalItems }}
              </span>
            </NuxtLink>
          </nav>
        </div>
      </div>
    </header>

    <main style="max-width: 1280px; margin: 0 auto; padding: 32px 16px;">
      <slot />
    </main>
  </div>
</template>

<script setup>
const { data: categories } = await useFetch('https://dummyjson.com/products/categories')

const categoryItems = computed(() => {
  if (!categories.value) return []
  return categories.value.map(cat => ({
    label: cat.name,
    to: `/kategori/${cat.slug}`
  }))
})

const cartStore = useCartStore()


const showCategories = ref(false)

const toggleDropdown = () => {
  showCategories.value = !showCategories.value
}


onMounted(() => {
  const handleClickOutside = (e) => {
    const dropdown = document.getElementById('kategori-dropdown')
    if (dropdown && !dropdown.contains(e.target)) {
      showCategories.value = false
    }
  }
  document.addEventListener('click', handleClickOutside)
  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
})
</script>