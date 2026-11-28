<template>
  <div style="min-height: 80vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #f48fb1 100%); border-radius: 24px; margin: 20px; padding: 40px; box-shadow: 0 20px 60px rgba(244, 143, 177, 0.3);">
    
    <div style="position: relative; width: 100%; max-width: 600px; text-align: center;">
      
      <div style="width: 100px; height: 100px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 32px; box-shadow: 0 8px 32px rgba(0,0,0,0.1); font-size: 48px;">
        🛍️
      </div>
      
      <h1 style="font-size: 48px; font-weight: 800; color: #374151; margin-bottom: 16px; letter-spacing: -1px; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);">
        İrem Gül
      </h1>
      
      <p style="font-size: 20px; color: #4b5563; margin-bottom: 40px; line-height: 1.6; font-weight: 400;">
        DummyJSON API ile hazırlanmış<br>
        <span style="font-weight: 600; color: #6b7280;">e-ticaret final projesi</span>
      </p>
      
      <NuxtLink 
        to="/urunler" 
        style="display: inline-flex; align-items: center; gap: 12px; padding: 18px 40px; background: #7cb342; color: white; text-decoration: none; border-radius: 50px; font-size: 18px; font-weight: 600; box-shadow: 0 8px 24px rgba(124, 179, 66, 0.4); transition: all 0.3s ease; border: 3px solid #8bc34a;"
        onmouseover="this.style.background='#689f38';this.style.transform='translateY(-3px)';this.style.boxShadow='0 12px 32px rgba(124, 179, 66, 0.5)'"
        onmouseout="this.style.background='#7cb342';this.style.transform='translateY(0)';this.style.boxShadow='0 8px 24px rgba(124, 179, 66, 0.4)'"
      >
        <span>🛒</span>
        Alışverişe Başla
        <span>→</span>
      </NuxtLink>
      
      <div style="display: flex; justify-content: center; gap: 8px; margin-top: 48px;">
        <span style="width: 8px; height: 8px; background: #f48fb1; border-radius: 50%;"></span>
        <span style="width: 8px; height: 8px; background: #7cb342; border-radius: 50%;"></span>
        <span style="width: 8px; height: 8px; background: #f48fb1; border-radius: 50%;"></span>
      </div>
    </div>
    
    <div style="margin-top: auto; padding-top: 40px; text-align: center;">
      <p style="font-size: 14px; color: #9ca3af; font-weight: 500;">
        ✨ Nuxt.js + Nuxt UI + DummyJSON API
      </p>
    </div>
  </div>
</template>