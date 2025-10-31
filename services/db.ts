import { Alarm, Task, Stats } from '../types';

const DB_NAME = 'AlarmageddonDB';
const DB_VERSION = 2; // Incremented to fix schema issue
let db: IDBDatabase;

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('IndexedDB error:', request.error);
      reject('Error opening database');
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const dbInstance = (event.target as IDBOpenDBRequest).result;
      if (!dbInstance.objectStoreNames.contains('alarms')) {
        dbInstance.createObjectStore('alarms', { keyPath: 'id', autoIncrement: true });
      }
      if (!dbInstance.objectStoreNames.contains('tasks')) {
        dbInstance.createObjectStore('tasks', { keyPath: 'id', autoIncrement: true });
      }
      if (!dbInstance.objectStoreNames.contains('stats')) {
        const statsStore = dbInstance.createObjectStore('stats'); // Removed keypath to fix error
        // Initialize stats
        statsStore.transaction.oncomplete = () => {
            const statsObjectStore = dbInstance.transaction('stats', 'readwrite').objectStore('stats');
            const initialStats: Stats = {
                successRate: 100,
                avgSolveTime: 0,
                totalSuccessfulWakeups: 0,
                disciplineStreak: 0,
                lastWakeupDate: '',
            };
            statsObjectStore.put(initialStats, 'mainStats'); // Use an explicit key
        };
      }
      // This handles the case where the stats store was created with a bad keyPath
      if (event.oldVersion < 2) {
        if(dbInstance.objectStoreNames.contains('stats')) {
            dbInstance.deleteObjectStore('stats');
        }
        const statsStore = dbInstance.createObjectStore('stats');
        statsStore.transaction.oncomplete = () => {
             const statsObjectStore = dbInstance.transaction('stats', 'readwrite').objectStore('stats');
            const initialStats: Stats = {
                successRate: 100,
                avgSolveTime: 0,
                totalSuccessfulWakeups: 0,
                disciplineStreak: 0,
                lastWakeupDate: '',
            };
            statsObjectStore.put(initialStats, 'mainStats');
        };
      }
    };
  });
};

export const initDB = async () => {
  db = await openDB();
};

const getStore = (storeName: string, mode: IDBTransactionMode) => {
  const tx = db.transaction(storeName, mode);
  return tx.objectStore(storeName);
};

// Alarms
export const getAlarms = (): Promise<Alarm[]> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('alarms', 'readonly');
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const addAlarm = (alarm: Omit<Alarm, 'id'>): Promise<number> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('alarms', 'readwrite');
    const request = store.add(alarm);
    request.onsuccess = () => resolve(request.result as number);
    request.onerror = () => reject(request.error);
  });
};

export const updateAlarm = (alarm: Alarm): Promise<number> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('alarms', 'readwrite');
    const request = store.put(alarm);
    request.onsuccess = () => resolve(request.result as number);
    request.onerror = () => reject(request.error);
  });
};

export const deleteAlarm = (id: number): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('alarms', 'readwrite');
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

// Tasks
export const getTasks = (date: string): Promise<Task[]> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const store = getStore('tasks', 'readonly');
        const request = store.getAll();
        request.onsuccess = () => {
            const allTasks: Task[] = request.result;
            resolve(allTasks.filter(task => task.date === date));
        };
        request.onerror = () => reject(request.error);
    });
};

export const addTask = (task: Omit<Task, 'id' | 'completed'>): Promise<number> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const store = getStore('tasks', 'readwrite');
        const fullTask = { ...task, completed: false };
        const request = store.add(fullTask);
        request.onsuccess = () => resolve(request.result as number);
        request.onerror = () => reject(request.error);
    });
};

export const updateTask = (task: Task): Promise<number> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const store = getStore('tasks', 'readwrite');
        const request = store.put(task);
        request.onsuccess = () => resolve(request.result as number);
        request.onerror = () => reject(request.error);
    });
};

export const deleteTask = (id: number): Promise<void> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const store = getStore('tasks', 'readwrite');
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
};

export const clearTasksByDate = (date: string): Promise<void> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const tx = db.transaction('tasks', 'readwrite');
        const store = tx.objectStore('tasks');
        const request = store.getAll();

        request.onsuccess = () => {
            const allTasks: Task[] = request.result;
            const tasksToDelete = allTasks.filter(task => task.date === date);
            
            tasksToDelete.forEach(task => {
                store.delete(task.id);
            });
        };

        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

export const deleteCompletedTasksByDate = (date: string): Promise<void> => {
    return new Promise(async (resolve, reject) => {
        await openDB();
        const tx = db.transaction('tasks', 'readwrite');
        const store = tx.objectStore('tasks');
        const request = store.getAll();

        request.onsuccess = () => {
            const allTasks: Task[] = request.result;
            const tasksToDelete = allTasks.filter(task => task.date === date && task.completed);
            
            tasksToDelete.forEach(task => {
                store.delete(task.id);
            });
        };

        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};


// Stats
export const getStats = (): Promise<Stats | null> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('stats', 'readonly');
    const request = store.get('mainStats');
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
};

export const updateStats = (stats: Stats): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    await openDB();
    const store = getStore('stats', 'readwrite');
    const request = store.put(stats, 'mainStats');
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};