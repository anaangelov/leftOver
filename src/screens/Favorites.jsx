import Header from "../components/Header.jsx";
import OfferCard from "../components/OfferCard.jsx";

function Favorites({ offers, favorites, openOffer, goBack }) {
  const favoriteOffers = offers.filter((offer) => favorites.includes(offer.shop));

  return (
    <div className="screen">
      <Header title="Favorite restaurants" goBack={goBack} />

      {favoriteOffers.length === 0 && (
        <p className="muted">Tap the heart on an offer to save the restaurant here.</p>
      )}

      <div className="offer-list">
        {favoriteOffers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} onClick={() => openOffer(offer.id)} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
