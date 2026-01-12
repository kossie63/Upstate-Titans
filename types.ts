
export interface Location {
  lat: number;
  lng: number;
}

export interface RecyclingCenter {
  name: string;
  address: string;
  uri: string;
  description: string;
  type: 'dispensary' | 'recycling_center' | 'hazardous_waste';
}

export interface WasteType {
  id: string;
  label: string;
  icon: string;
  instructions: string;
}

export enum AppTab {
  FINDER = 'finder',
  GUIDE = 'guide',
  ASSISTANT = 'assistant'
}
