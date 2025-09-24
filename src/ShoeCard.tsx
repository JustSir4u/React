import './cipostilus.css'

interface Shoe {
    model: string;
    brand: string;
    isLimitedEdition: boolean;
    releaseYear: number;
    sports: string[];
}

function ShoeCard({ model, brand, isLimitedEdition, releaseYear, sports }: Shoe) {
  const cardStyle = {
    backgroundColor: isLimitedEdition ? '#FFD700' : '#f2f2f2',
    color: isLimitedEdition ? '#000' : '#333',
    padding: '20px',
    margin: '10px',
    borderRadius: '8px'
  };

  return (
    <div id="cipokartya" style={cardStyle}>
      <p><strong>Modell:</strong> <span className="kiemelt">{model}</span></p>
      <p><strong>Márka:</strong> {brand}</p>
      <p><strong>Kiadás éve:</strong> {releaseYear}</p>
      <p><strong>Sportágak:</strong> {sports.join(', ')}</p>
      <p>{isLimitedEdition ? 'Ez egy limitált kiadású modell.' : 'Ez egy általánosan elérhető modell.'}</p>
    </div>
  );
}

export default ShoeCard;