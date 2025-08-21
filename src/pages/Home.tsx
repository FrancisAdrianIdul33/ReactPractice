import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel } from '@ionic/react';
import "../components/CSS/home.css"; // import your CSS
import Search from '../components/GlobalComponents/Search';
import SimpleIonItem from '../components/GlobalComponents/SimpleIontItem';
import { useState} from 'react';
const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const items = [
    { text: "Rose" },
    { text: "Safron" },
    { text: "Poppy", nowrap: true },
  ];

   const filteredItems = items.filter(item =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>

        <Search onSearchChange={(val) => setSearchTerm(val)} />
       {filteredItems.map((item, index) => (
          <SimpleIonItem key={index} text={item.text} nowrap={item.nowrap} />
        ))}
      </IonContent>
    </IonPage>
  );
};

export default Home;
