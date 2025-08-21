import { 
    IonButtons,
      IonContent, 
      IonHeader, 
      IonMenuButton, 
      IonPage, 
      IonTitle, 
      IonToolbar 
  } from '@ionic/react';
import Search from '../components/GlobalComponents/Search';
  
  const Abouts: React.FC = () => {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>About me</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
            <Search/>
        </IonContent>
      </IonPage>
    );
  };
  
  export default Abouts;