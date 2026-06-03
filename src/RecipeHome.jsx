import { useNavigate } from 'react-router-dom';

function RecipeHome() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Welcome to My Recipe Book</h1>
            <p>Discover delicious recipes and improve your cooking skills. Let's make your kitchen the best place in your home!</p>
            <button onClick={() => navigate('/tips')}>View Cooking Tips</button>
        </div>
    );
}

export default RecipeHome;