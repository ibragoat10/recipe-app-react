import { useEffect, useState } from 'react';
import { getRecipes } from '../services/api';
import RecipeCard from '../components/RecipeCard';

const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getRecipes()
      .then(res => {
        setRecipes(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Impossible de charger les recettes.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Chargement des gourmandises... 👨‍🍳</p>
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Nos Recettes</h1>
      <div style={gridStyle}>
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  gap: '2rem'
};

export default HomePage;