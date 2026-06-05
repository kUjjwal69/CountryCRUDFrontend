export interface Country {
  countryId: number;
  countryName: string;
  countryCode: string;
  states?: State[];
}

export interface State {
  stateId: number;
  stateName: string;
  countryId: number;
  country?: Country;
  cities?: City[];
}

export interface City {
  cityId: number;
  cityName: string;
  stateId: number;
  state?: State;
}
