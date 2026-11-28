<template>
  <div style="min-height: 100vh; background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #f48fb1 100%); padding: 24px 16px;">
    <div style="max-width: 800px; margin: 0 auto;">
      
      <div style="background: white; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(244, 143, 177, 0.2);">
        <h1 style="font-size: 28px; font-weight: 700; color: #374151; margin: 0; display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 32px;">🛒</span> Sepet
        </h1>
      </div>
      
      <div v-if="cartStore.items.length === 0" style="text-align: center; padding: 64px 0; background: white; border-radius: 16px; box-shadow: 0 4px 20px rgba(244, 143, 177, 0.2);">
        <div style="font-size: 80px; margin-bottom: 16px;">🛒</div>
        <p style="font-size: 20px; color: #6b7280; font-weight: 500;">Sepetiniz boş</p>
        <p style="font-size: 14px; color: #9ca3af; margin-top: 8px;">Ürün eklemek için alışverişe başlayın</p>
        <NuxtLink to="/urunler" style="display: inline-block; margin-top: 24px; padding: 14px 28px; background: #7cb342; color: white; text-decoration: none; border-radius: 12px; font-weight: 600; transition: all 0.3s;" onmouseover="this.style.background='#689f38';this.style.transform='translateY(-2px)'" onmouseout="this.style.background='#7cb342';this.style.transform='translateY(0)'">
          Alışverişe Başla →
        </NuxtLink>
      </div>
      
      <div v-else style="display: flex; flex-direction: column; gap: 16px;">
        <div v-for="item in cartStore.items" :key="item.id" style="background: white; border-radius: 16px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); display: flex; align-items: center; gap: 20px; border: 1px solid #fce4ec; transition: all 0.2s;" onmouseover="this.style.borderColor='#f48fb1';this.style.boxShadow='0 8px 24px rgba(244, 143, 177, 0.15)'" onmouseout="this.style.borderColor='#fce4ec';this.style.boxShadow='0 4px 16px rgba(0,0,0,0.08)'">
          <img :src="item.thumbnail" :alt="item.title" style="width: 80px; height: 80px; object-fit: cover; border-radius: 12px; border: 2px solid #fce4ec;">
          
          <div style="flex: 1;">
            <h3 style="font-weight: 700; color: #374151; font-size: 16px; margin-bottom: 4px;">{{ item.title }}</h3>
            <p style="color: #7cb342; font-weight: 700; font-size: 18px;">{{ item.price }} ₺</p>
          </div>
          
          <div style="display: flex; align-items: center; gap: 8px;">
            <button @click="cartStore.decreaseQuantity(item.id)" style="width: 36px; height: 36px; border: 2px solid #f8bbd9; background: white; border-radius: 8px; cursor: pointer; font-size: 18px; color: #f48fb1; transition: all 0.2s; display: flex; align-items: center; justify-content: center;" onmouseover="this.style.background='#fce4ec'" onmouseout="this.style.background='white'">-</button>
            <span style="width: 36px; text-align: center; font-weight: 700; color: #374151; font-size: 16px;">{{ item.quantity }}</span>
            <button @click="cartStore.increaseQuantity(item.id)" style="width: 36px; height: 36px; border: 2px solid #f8bbd9; background: white; border-radius: 8px; cursor: pointer; font-size: 18px; color: #f48fb1; transition: all 0.2s; display: flex; align-items: center; justify-content: center;" onmouseover="this.style.background='#fce4ec'" onmouseout="this.style.background='white'">+</button>
          </div>
          
          <button @click="cartStore.removeFromCart(item.id)" style="width: 40px; height: 40px; border: none; background: #fce4ec; color: #e91e63; border-radius: 8px; cursor: pointer; font-size: 18px; transition: all 0.2s; display: flex; align-items: center; justify-content: center;" onmouseover="this.style.background='#f8bbd9';this.style.transform='scale(1.1)'" onmouseout="this.style.background='#fce4ec';this.style.transform='scale(1)'">
            🗑️
          </button>
        </div>
        
        <div style="background: white; border-radius: 16px; padding: 24px; margin-top: 8px; box-shadow: 0 4px 20px rgba(244, 143, 177, 0.2); border: 2px solid #7cb342;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <p style="font-size: 14px; color: #6b7280; margin-bottom: 4px;">Toplam Ürün: {{ cartStore.totalItems }}</p>
              <p style="font-size: 24px; font-weight: 800; color: #374151;">Toplam:</p>
            </div>
            <p style="font-size: 32px; font-weight: 800; color: #7cb342;">{{ cartStore.totalPrice }} ₺</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const cartStore = useCartStore()
</script>