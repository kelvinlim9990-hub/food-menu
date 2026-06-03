import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RecipeHome from './RecipeHome';
import CookingTips from './CookingTips';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecipeHome />} />
        <Route path="/tips" element={<CookingTips />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;