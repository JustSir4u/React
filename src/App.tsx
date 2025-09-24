import './App.css'
import ShoeCard from './ShoeCard';

function Fejlec() {
  return <h1 id="fő-cím">Ikonikus cipők</h1>
}

function Lablec() {
  const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString();
  };

  return (
    <small className="footer-text">
      Az oldalt készítette: <strong>Sztankovics Márk</strong> , 
      Készítés dátuma: <strong>{getCurrentDate()}</strong>
    </small>
  );
}

function App() {
  const mainStyle = {
    margin: '10px'
  };

  return (
    <main style={mainStyle}>
      <Fejlec />
      <div className="cards-row">
        <ShoeCard
          model="Air Jordan 1"
          brand="Nike"
          isLimitedEdition={true}
          releaseYear={1985}
          sports={['Basketball']}
        />
        <ShoeCard
          model='Stan Smith'
          brand='Adidas'
          isLimitedEdition={false}
          releaseYear={1971}
          sports={['Tennis']}
        />
        <ShoeCard
          model='Chuck Taylor All Star'
          brand='Converse'
          isLimitedEdition={false}
          releaseYear={1917}
          sports={['Basketball', 'Casual']}
        />
      </div>
      <Lablec />
    </main>
  )
}

export default App
