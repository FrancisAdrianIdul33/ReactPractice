import React, { useState } from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";

import Search from "../components/GlobalComponents/Search";
import Card from "../components/GlobalComponents/Card";
import "../components/CSS/gallery.css";

import F1 from "../components/Images/f1.jpg";
import F2 from "../components/Images/f2.jpg";
import F3 from "../components/Images/f3.jpg";

const Gallery: React.FC = () => {
  // 🔹 Array of card data
  const cardsData = [
    { title: "Flower Ranger", imageSrc: F1, color: "primary" },
    { title: "Candy Blossom", imageSrc: F2, color: "secondary" },
    { title: "Vermillion Apricot", imageSrc: F3, color: "tertiary" },
  ];

  // 🔹 State for search filter
  const [searchText, setSearchText] = useState("");

  // 🔹 Filter cards based on search text
  const filteredCards = cardsData.filter((card) =>
    card.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Gallery</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {/* Pass handler to Search */}
        <Search
          placeholder="Search flowers..."
          onSearchChange={(value) => setSearchText(value)}
        />

        <div className="gallery-container">
          {filteredCards.length > 0 ? (
            filteredCards.map((card, index) => (
              <Card
                key={index}
                title={card.title}
                imageSrc={card.imageSrc}
                color={card.color}
              />
            ))
          ) : (
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              No results found
            </p>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Gallery;
