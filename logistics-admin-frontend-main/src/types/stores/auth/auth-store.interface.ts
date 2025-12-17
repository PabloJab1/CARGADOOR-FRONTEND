export interface IAuthStoreState {
  user: any;
  bearerToken: string;
  isAuthenticated: boolean;
}

export interface IAuthStoreAction {
  logout: () => void;
  setUser: (user: any) => void;
  setBearerToken: (token: string) => void;
}

export type IAuthStore = IAuthStoreState & IAuthStoreAction;
