/**
 * NOTE: This project runs on legacy architecture and WeakRef is not available.
 * Uncomment the next line to reproduce the crash if running in New Architecture
 * or another runtime where WeakRef exists.
 */
// (globalThis as any).WeakRef = undefined;


/**
 * NOTE: the line below loads a polyfill for the WeakRef.
 */
// import './weakRefPolyfill';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
