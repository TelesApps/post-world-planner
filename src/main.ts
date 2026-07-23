import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 1. Variables first so everything else can use them
import './assets/styles/variables.css'

// 2. Base reset and global styles
import './assets/styles/main.css'

// 3. Typography rules
import './assets/styles/typography.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
