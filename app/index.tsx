// import LoginScreen from "../screens/LoginScreen";

// export default LoginScreen;



import { createElement, type ComponentType } from 'react';

declare const require: (path: string) => { default: ComponentType };

const BDOabvScreen = require('../screens/BDOabvScreen').default;

export default function Index() {
  return createElement(BDOabvScreen);
}
