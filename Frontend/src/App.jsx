import { router } from "./app.routes"
import { AuthProvider } from './features/auth/auth.contex.jsx'
import { PostContextProvider } from './features/posts/post.context.jsx'
import { RouterProvider } from "react-router-dom"
import "./features/shared/global.scss"

function App() {
  return (
      <AuthProvider>
        <PostContextProvider>
          <RouterProvider router={router} />
        </PostContextProvider>
      </AuthProvider>
  )
}

export default App
