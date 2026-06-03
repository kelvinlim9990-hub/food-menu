import { useNavigate } from 'react-router-dom';

function CookingTips() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Cooking Tips</h1>
            <ul>
                <li>🔍 Always taste your food as you cook.</li>
                <li>🍖 Let meat rest before slicing to keep it juicy.</li>
                <li>🌿 Use fresh herbs for the best flavor.</li>
            </ul>
            <button onClick={() => navigate('/')}>Back to Recipes</button>
        </div>
    );
}

export default CookingTips;