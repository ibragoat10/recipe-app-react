import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={navStyle}>
      <Link to="/" style={logoStyle}>🥘 La Caverne</Link>
      <Link to="/add" style={addButtonStyle}>+ Ajouter une recette</Link>
    </nav>
  );
};

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 0',
  borderBottom: '2px solid #eee',
  marginBottom: '2rem'
}

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  textDecoration: 'none',
  color: '#646cff'
};

const addButtonStyle = {
  backgroundColor: '#646cff',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: '600'
};

export default Navbar;