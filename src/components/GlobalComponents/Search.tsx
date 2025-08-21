// Search.tsx
import React from 'react';
import { IonCard, IonCardContent, IonInput, IonButton, IonIcon } from '@ionic/react';
import { searchOutline } from 'ionicons/icons';

type SearchProps = {
  placeholder?: string;   
  buttonLabel?: string;   
  onSearchChange?: (value: string) => void; // 🔹 new prop
};

const Search: React.FC<SearchProps> = ({ placeholder = "Search...", buttonLabel, onSearchChange }) => {
  return (
    <IonCard>
      <IonCardContent style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <IonInput
          placeholder={placeholder}
          clearInput
          onIonInput={(e) => onSearchChange?.(e.detail.value!)} // 🔹 call parent
        />
        <IonButton>
          {buttonLabel ? buttonLabel : <IonIcon icon={searchOutline} slot="icon-only" />}
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
};

export default Search;
