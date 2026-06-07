import AppRouter from './AppRouter.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { Toast23Provider } from "toast-23";


function App() {

  return (
    <Toast23Provider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </Toast23Provider>
  )
}

export default App
