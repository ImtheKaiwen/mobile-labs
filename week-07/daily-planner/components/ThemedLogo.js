import { Image, useColorScheme } from 'react-native';
import DarkLogo from '../assets/img/logo_dark.png';
import LightLogo from '../assets/img/logo_light.png';

export default function ThemedLogo() {
  const colorScheme = useColorScheme();
  const logo = colorScheme === 'dark' ? DarkLogo : LightLogo;

  return <Image source={logo} style={{ width: 72, height: 72 }} />;
}
