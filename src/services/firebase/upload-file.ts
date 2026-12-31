import { ref, uploadBytes } from 'firebase/storage';

import { storage } from './sdk';

/** On the web a picked file is a blob: address, so it is read back into memory first. */
export async function uploadFile(path: string, uri: string, contentType: string) {
  const blob = await (await fetch(uri)).blob();
  await uploadBytes(ref(storage, path), blob, { contentType });
}
