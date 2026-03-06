import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{recipe.title}</h3>
      <p style={styles.category}>🏷️ {recipe.category}</p>
      <p style={styles.description}>{recipe.description.substring(0, 60)}...</p>
    <div style={styles.footer}>
      <span>⏱️ {recipe.prepTime} min</span>
    <div style={{ display: 'flex', gap: '5px' }}>
      <Link to={`/edit/${recipe.id}`} style={styles.editIcon}>✏️</Link>
      <Link to={`/recipe/${recipe.id}`} style={styles.button}>Voir détail</Link>
  </div>
</div>
    </div>
  );
};

const styles = {
 card: { 
    border: 'none', 
    borderRadius: '15px', 
    padding: '1.5rem', 
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
    backgroundColor: '#fff', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'space-between',
    transition: 'transform 0.2s ease-in-out',
    cursor: 'pointer'
  },

  editIcon: {
  textDecoration: 'none',
  padding: '5px 5px',
  backgroundColor: '#cfdcad',
  borderRadius: '5px',
  fontSize: '0.9rem'
}
 
};

export default RecipeCard;