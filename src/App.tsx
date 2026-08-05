import { RouterProvider, Route } from "./router/Router";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";

export default function App() {
  return (
    <RouterProvider>
      <Route path="/">
        <Home />
      </Route>
      <Route path="/gallery">
        <Gallery />
      </Route>
    </RouterProvider>
  );
}
