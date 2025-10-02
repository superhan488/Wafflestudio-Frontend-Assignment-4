import { BrowserRouter, Route, Routes } from "react-router-dom";
import RecipeDetailPage from "./RecipeDetailPage";
import RecipePage from "./RecipePage";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<RecipePage />} />
          <Route path="/recipe/:id" element={<RecipeDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;