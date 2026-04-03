import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import './index.scss'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Provider делает store доступным для всех компонентов внутри */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
