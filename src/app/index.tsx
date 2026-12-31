import { Redirect } from 'expo-router';

/** The bare address, which old links and the app's own start use, leads to Home. */
export default function StartRoute() {
  return <Redirect href="/home" />;
}
