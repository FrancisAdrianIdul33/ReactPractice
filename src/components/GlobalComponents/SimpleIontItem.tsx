// IonItem.tsx
import React from "react";
import { IonItem, IonLabel } from "@ionic/react";

interface ItemProps {
  text: string;
  nowrap?: boolean;
}

const SimpleIonItem: React.FC<ItemProps> = ({ text, nowrap }) => {
  return (
    <IonItem>
      <IonLabel className={nowrap ? "ion-text-nowrap" : ""}>
        {text}
      </IonLabel>
    </IonItem>
  );
};

export default SimpleIonItem;
