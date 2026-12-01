import * as FileSystem from 'expo-file-system/legacy';

// Camera and gallery URIs point at a cache file, so copy the photo into permanent app storage.
export async function savePhoto(uri, id) {
  const folder = `${FileSystem.documentDirectory}reports/`;
  await FileSystem.makeDirectoryAsync(folder, { intermediates: true });

  const extension = uri.split('?')[0].match(/\.[a-zA-Z0-9]+$/)?.[0] || '.jpg';
  const target = `${folder}${id}${extension}`;
  await FileSystem.copyAsync({ from: uri, to: target });
  return target;
}

export async function deletePhoto(uri) {
  try {
    await FileSystem.deleteAsync(uri, { idempotent: true });
  } catch (error) {
    console.log('Fotoğraf silinemedi:', error);
  }
}
