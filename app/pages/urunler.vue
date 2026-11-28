<template>
  <div style="min-height: 100vh; background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #f48fb1 100%); padding: 24px 16px;">
    <div style="max-width: 1200px; margin: 0 auto;">
      
      <div style="background: white; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(244, 143, 177, 0.2);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h1 style="font-size: 28px; font-weight: 700; color: #374151; margin: 0;">Ürünler</h1>
          <span style="font-size: 14px; color: #6b7280; background: #fce4ec; padding: 6px 12px; border-radius: 20px;">{{ products?.total || 0 }} ürün</span>
        </div>
        
        <div style="position: relative; width: 100%;">
          <span style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); font-size: 20px; color: #f48fb1; z-index: 2;">🔍</span>
          <input 
            v-model="searchQuery" 
            placeholder="Ürün ara..." 
            @keyup.enter="handleSearch"
            style="width: 100%; padding: 14px 20px 14px 48px; border: 2px solid #f8bbd9; border-radius: 12px; font-size: 16px; color: #374151; background: #fff5f7; transition: all 0.3s; outline: none; box-sizing: border-box;"
            onfocus="this.style.borderColor='#f48fb1';this.style.boxShadow='0 0 0 4px rgba(244, 143, 177, 0.2)'"
            onblur="this.style.borderColor='#f8bbd9';this.style.boxShadow='none'"
          />
        </div>
      </div>

      <div v-if="pending" style="display: flex; justify-content: center; padding: 48px 0;">
        <div style="width: 48px; height: 48px; border: 4px solid #fce4ec; border-top: 4px solid #f48fb1; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      </div>

      <div v-else-if="products?.products?.length" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;">
        <div v-for="product in products.products" :key="product.id" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.08); transition: all 0.3s ease; border: 1px solid #fce4ec;" onmouseover="this.style.transform='translateY(-8px)';this.style.boxShadow='0 12px 40px rgba(244, 143, 177, 0.25)'" onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 4px 16px rgba(0,0,0,0.08)'">
          
          <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #fff5f7 0%, #fce4ec 100%); overflow: hidden; display: flex; align-items: center; justify-content: center; position: relative;">
            <img :src="product.thumbnail" :alt="product.title" style="width: 100%; height: 100%; object-fit: contain; padding: 16px; transition: transform 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            <span style="position: absolute; top: 12px; left: 12px; background: rgba(124, 179, 66, 0.9); color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: capitalize;">
              {{ product.category }}
            </span>
          </div>
          
          <div style="padding: 20px;">
            <h3 style="font-weight: 700; color: #374151; margin-bottom: 8px; font-size: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ product.title }}</h3>
            
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 12px;">
              <span style="color: #fbbf24; font-size: 16px;">⭐</span>
              <span style="font-size: 14px; color: #6b7280; font-weight: 500;">{{ product.rating }}</span>
            </div>
            
            <p style="font-size: 24px; font-weight: 800; color: #7cb342; margin-bottom: 16px;">{{ product.price }} ₺</p>
            
            <div style="display: flex; gap: 8px;">
              <NuxtLink :to="`/urun/${product.id}`" style="flex: 1; padding: 10px 16px; background: white; color: #f48fb1; border: 2px solid #f8bbd9; border-radius: 10px; text-decoration: none; font-size: 14px; font-weight: 600; text-align: center; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.2s;" onmouseover="this.style.background='#fce4ec';this.style.color='#e91e63'" onmouseout="this.style.background='white';this.style.color='#f48fb1'">
                👁 Detay
              </NuxtLink>
              <button @click="cartStore.addToCart(product)" style="padding: 10px 16px; background: #7cb342; color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 14px; font-weight: 600; transition: all 0.2s;" onmouseover="this.style.background='#689f38';this.style.transform='scale(1.05)'" onmouseout="this.style.background='#7cb342';this.style.transform='scale(1)'">
                🛒 +
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else style="text-align: center; padding: 64px 0; background: white; border-radius: 16px; box-shadow: 0 4px 20px rgba(244, 143, 177, 0.2);">
        <div style="font-size: 64px; margin-bottom: 16px;">😕</div>
        <p style="font-size: 18px; color: #6b7280; font-weight: 500;">Ürün bulunamadı</p>
        <p style="font-size: 14px; color: #9ca3af; margin-top: 8px;">Başka bir arama terimi deneyin</p>
      </div>

      <div v-if="products?.total > limit" style="display: flex; justify-content: center; margin-top: 32px; gap: 8px;">
        <button 
          v-for="page in totalPages" 
          :key="page" 
          @click="goToPage(page)"
          :style="currentPage === page ? 'padding: 12px 20px; background: #f48fb1; color: white; border: none; border-radius: 12px; cursor: pointer; font-weight: 700; box-shadow: 0 4px 12px rgba(244, 143, 177, 0.4);' : 'padding: 12px 20px; background: white; color: #374151; border: 2px solid #f8bbd9; border-radius: 12px; cursor: pointer; font-weight: 600; transition: all 0.2s;'"
          onmouseover="if(this.style.background!=='rgb(244, 143, 177)'){this.style.background='#fce4ec';this.style.borderColor='#f48fb1'}"
          onmouseout="if(this.style.background!=='rgb(244, 143, 177)'){this.style.background='white';this.style.borderColor='#f8bbd9'}"
        >
          {{ page }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const limit = 12
const currentPage = ref(Number(route.query.page) || 1)
const searchQuery = ref(route.query.q || '')

const skip = computed(() => (currentPage.value - 1) * limit)

const url = computed(() => {
  if (searchQuery.value) {
    return `https://dummyjson.com/products/search?q=${searchQuery.value}&limit=${limit}&skip=${skip.value}`
  }
  return `https://dummyjson.com/products?limit=${limit}&skip=${skip.value}`
})

const { data: products, pending } = await useFetch(url, { watch: [url] })

const totalPages = computed(() => {
  if (!products.value?.total) return 0
  return Math.ceil(products.value.total / limit)
})

const handleSearch = () => {
  currentPage.value = 1
  router.push({ query: { q: searchQuery.value, page: 1 } })
}

const goToPage = (page) => {
  currentPage.value = page
  const query = { ...route.query, page }
  if (!searchQuery.value) delete query.q
  router.push({ query })
}
</script>

<style>
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>