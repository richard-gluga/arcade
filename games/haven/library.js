// Explicit device copies are independent of autosave and never sent to the arcade.
// Every transaction is scoped to the identity present at the start of the action.
let opening;
function database() {
  return (opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('haven-studio-1', 1);
    req.onupgradeneeded = () =>
      req.result
        .createObjectStore('library', { keyPath: 'id', autoIncrement: true })
        .createIndex('owner', 'owner');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
}
export async function library(owner, action = 'list', entry) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('library', action === 'list' ? 'readonly' : 'readwrite');
    const store = tx.objectStore('library');
    let result;
    if (action === 'add') store.add({ ...entry, owner, created: Date.now() });
    else if (action === 'remove') {
      const req = store.get(entry.id);
      req.onsuccess = () => {
        if (req.result?.owner === owner) store.delete(entry.id);
      };
    } else {
      const req = store.index('owner').getAll(owner);
      req.onsuccess = () => {
        result = req.result.reverse();
        if (action === 'clear') for (const v of result) store.delete(v.id);
      };
    }
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(tx.error);
    tx.onerror = () => reject(tx.error);
  });
}
export function shareFile(plot) {
  const file = new File([JSON.stringify({ version: 1, plot })], 'Haven.json', { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    return navigator.share({ files: [file], title: 'My Haven design' });
  }
  const a = document.createElement('a');
  a.download = file.name;
  a.href = URL.createObjectURL(file);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  return Promise.resolve('file');
}
