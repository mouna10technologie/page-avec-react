import Carte from "./Carte";
import "./Carreau.css";
function Carreau({ Carr }) {
  return (
    <>
      <div className="div_Carreau">
        {Carr.map((valeur) => (
          <Carte
            image={valeur.image}
            titre={valeur.titre}
            description={valeur.description}
          />
        ))}
      </div>
    </>
  );
}
export default Carreau;
