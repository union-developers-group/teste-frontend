export interface UserName {
  title: string;
  first: string;
  last: string;
}

export interface UserPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface UserDob {
  date: string;
  age: number;
}

export interface UserCoordinates {
  latitude: string;
  longitude: string;
}

export interface UserLocation {
  street: {
    number: number;
    name: string;
  };
  city: string;
  state: string;
  country: string;
  postcode: string;
  coordinates: UserCoordinates;
}

export interface UserLogin {
  uuid: string;
  username: string;
}

export interface User {
  login: UserLogin;
  name: UserName;
  email: string;
  phone: string;
  cell: string;
  picture: UserPicture;
  dob: UserDob;
  location: UserLocation;
  gender: string;
  nationality: string;
}

export interface ApiResponse {
  results: User[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}
