import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify.js'
import 'vuetify/styles'
import '@fontsource/maple-mono/300.css'
import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/500.css'
import '@fontsource/maple-mono/600.css'
import '@fontsource/maple-mono/700.css'
import '@fontsource/maple-mono/400-italic.css'
import './styles.css'

createApp(App).use(vuetify).mount('#app')
