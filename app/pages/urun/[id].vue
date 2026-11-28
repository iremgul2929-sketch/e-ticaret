<template>
  <div v-if="product" style="min-height: 100vh; background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #f48fb1 100%); padding: 24px 16px;">
    <div style="max-width: 1200px; margin: 0 auto;">
      
      <div style="background: white; border-radius: 24px; padding: 32px; margin-bottom: 24px; box-shadow: 0 8px 32px rgba(244, 143, 177, 0.2);">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
          
          <div>
            <div style="width: 100%; height: 400px; background: linear-gradient(135deg, #fff5f7 0%, #fce4ec 100%); border-radius: 16px; overflow: hidden; margin-bottom: 16px; display: flex; align-items: center; justify-content: center;">
              <img :src="selectedImage" :alt="product.title" style="width: 100%; height: 100%; object-fit: contain; padding: 24px;">
            </div>
            <div style="display: flex; gap: 8px; overflow-x: auto;">
              <button
                v-for="(image, index) in product.images"
                :key="index"
                @click="selectedImage = image"
                style="width: 80px; height: 80px; border-radius: 12px; overflow: hidden; border: 3px solid; flex-shrink: 0; cursor: pointer; transition: all 0.2s;"
                :style="selectedImage === image ? 'border-color: #f48fb1; transform: scale(1.05);' : 'border-color: transparent;'"
              >
                <img :src="image" style="width: 100%; height: 100%; object-fit: cover;">
              </button>
            </div>
          </div>

          <div style="padding: 20px;">
            <span style="display: inline-block; padding: 6px 16px; background: #fce4ec; border-radius: 20px; font-size: 14px; color: #e91e63; font-weight: 600; text-transform: capitalize; margin-bottom: 16px;">
              {{ product.category }}
            </span>
            <h1 style="font-size: 32px; font-weight: 800; color: #374151; margin-bottom: 16px; line-height: 1.2;">{{ product.title }}</h1>
            <p style="color: #6b7280; margin-bottom: 24px; line-height: 1.6; font-size: 16px;">{{ product.description }}</p>
            
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
              <span style="font-size: 24px; color: #fbbf24;">⭐</span>
              <span style="font-size: 20px; font-weight: 700; color: #374151;">{{ product.rating }}</span>
            </div>
            
            <p style="font-size: 36px; font-weight: 800; color: #7cb342; margin-bottom: 32px;">{{ product.price }} ₺</p>
            
            <div style="display: flex; gap: 12px;">
              <button @click="cartStore.addToCart(product)" style="padding: 16px 32px; background: #7cb342; color: white; border: none; border-radius: 12px; cursor: pointer; font-size: 16px; font-weight: 600; transition: all 0.3s; display: flex; align-items: center; gap: 8px; box-shadow: 0 4px 16px rgba(124, 179, 66, 0.3);" onmouseover="this.style.background='#689f38';this.style.transform='translateY(-2px)';this.style.boxShadow='0 8px 24px rgba(124, 179, 66, 0.4)'" onmouseout="this.style.background='#7cb342';this.style.transform='translateY(0)';this.style.boxShadow='0 4px 16px rgba(124, 179, 66, 0.3)'">
                🛒 Sepete Ekle
              </button>
              <NuxtLink to="/sepet" style="padding: 16px 32px; background: white; color: #f48fb1; border: 2px solid #f8bbd9; border-radius: 12px; text-decoration: none; font-size: 16px; font-weight: 600; display: flex; align-items: center; gap: 8px; transition: all 0.3s;" onmouseover="this.style.background='#fce4ec';this.style.color='#e91e63'" onmouseout="this.style.background='white';this.style.color='#f48fb1'">
                🛒 Sepete Git
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <div style="background: white; border-radius: 24px; padding: 32px; box-shadow: 0 8px 32px rgba(244, 143, 177, 0.2);">
        <h2 style="font-size: 24px; font-weight: 700; color: #374151; margin-bottom: 24px; display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 28px;">💬</span> Reviews
        </h2>
        
        <div v-if="product.reviews?.length" style="display: flex; flex-direction: column; gap: 16px;">
          <div v-for="review in product.reviews" :key="review.reviewerEmail" style="border: 1px solid #fce4ec; border-radius: 16px; padding: 20px; background: #fff5f7; transition: all 0.2s;" onmouseover="this.style.borderColor='#f48fb1';this.style.boxShadow='0 4px 12px rgba(244, 143, 177, 0.15)'" onmouseout="this.style.borderColor='#fce4ec';this.style.boxShadow='none'">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <p style="font-weight: 700; color: #374151; font-size: 16px;">{{ review.reviewerName }}</p>
                <p style="font-size: 13px; color: #9ca3af; margin-top: 4px;">{{ new Date(review.date).toLocaleDateString('tr-TR') }}</p>
              </div>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span v-for="i in review.rating" :key="i" style="color: #fbbf24; font-size: 18px;">⭐</span>
              </div>
            </div>
            <p style="color: #6b7280; line-height: 1.6;">{{ review.comment }}</p>
          </div>
        </div>
        
        <p v-else style="color: #9ca3af; text-align: center; padding: 32px; font-size: 16px;">Henüz yorum yapılmamış</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const cartStore = useCartStore()

const { data: product } = await useFetch(`https://dummyjson.com/products/${route.params.id}`)

const selectedImage = ref(product.value?.thumbnail || '')

watch(product, (newProduct) => {
  if (newProduct?.thumbnail) {
    selectedImage.value = newProduct.thumbnail
  }
})
</script>