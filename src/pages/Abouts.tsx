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
import Video from '../components/video/Amuu.mp4';
  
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
<div>
      <video width="640" height="360" controls>
        <source src={Video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>


        </IonContent>
      </IonPage>
    );
  };
  
  export default Abouts;