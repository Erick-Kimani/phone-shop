import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Samsung Galaxy S25 Ultra',
            price: 60000,
            description: 'Samsung Galaxy S25 Ultra  5.7 inch, 268GB',
            long_description: 'The best phone',
            image: '/images/evgeny-opanasenko-H8-mb0OBx6s-unsplash.jpg',
            brand: 'Samsung',
            quantity: 6
        },
        {
            name: 'iphone 16',
            price: 35000,
            description: '5.7 inch, 268GB',
            long_description: 'The best phone',
            image: '/images/andrey-matveev-coyf_ihYwX8-unsplash.jpg',
            brand: 'iphone',
            quantity: 6  
        },
        {
            name: ' Tecno',
            price: 32000,
            description: ' Tecno spark 5.7 inch, 268GB',
            long_description: 'The best phone',
            image: '/images/andrey-matveev-coyf_ihYwX8-unsplash.jpg',
            brand: 'Tecno',
            quantity: 6  
        },
        {
            name: ' Vivo',
            price: 28000,
            description: '  5.7 inch, 268GB',
            long_description: 'The best phone',
            image: '/images/thai-nguyen-QH0ZAbWdu38-unsplash.jpg',
            brand: 'Vivo',
            quantity: 6  
        }
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
