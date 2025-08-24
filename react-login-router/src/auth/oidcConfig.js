// src/auth/oidcConfig.js
import { WebStorageStateStore } from "oidc-client-ts";

export const oidcConfig = {
  authority: "https://cognito-idp.eu-central-1.amazonaws.com/eu-central-1_9q70uqFHB",
  client_id: "4dn3o4d6debmge4bdg9dslcbeb",
  redirect_uri: "http://localhost:5173/auth/callback",
  response_type: "code",
  scope: "phone openid email",
  userStore: new WebStorageStateStore({ store: window.sessionStorage }),
  automaticSilentRenew: false,
  loadUserInfo: true,
};
