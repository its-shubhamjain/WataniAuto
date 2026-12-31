import { putFile, ref } from '@react-native-firebase/storage';

import { storage } from './sdk.native';

/** The native SDK streams straight from the file, so a large photo never fills the app's memory. */
export async function uploadFile(path: string, uri: string, contentType: string) {
  await putFile(ref(storage, path), uri, { contentType });
}
