/**
 * @format
 */

import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';

import Config from 'react-native-config';
import App from './src';
console.log(JSON.stringify(Config?.CONFIG),'sss');
AppRegistry.registerComponent(appName, () => App);
