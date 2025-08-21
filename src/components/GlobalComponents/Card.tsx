// components/GlobalComponents/Card.tsx
import React from 'react';
import { IonCard, IonCardHeader, IonCardTitle, IonImg } from '@ionic/react';

type CardProps = {
  title: string;
  imageSrc?: string;     // <-- image source as string
  color?: string;        // Ionic color: 'primary' | 'secondary' | ...
};

const Card: React.FC<CardProps> = ({ title, imageSrc, color = 'light' }) => {
  return (
    <IonCard color={color}>
      {imageSrc && (
        <div className="card-image-container">
          <IonImg src={imageSrc} alt={title} />
        </div>
      )}
      <IonCardHeader>
        <IonCardTitle>{title}</IonCardTitle>
      </IonCardHeader>
    </IonCard>
  );
};

export default Card;
