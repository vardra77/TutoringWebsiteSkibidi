import {app} from "./app";
import { getFirestore, doc, setDoc, getDoc, updateDoc, getDocs, collection } from "firebase/firestore";
import { v4 as uuidv4 } from 'uuid'; // Import the v4 generator

export const db = getFirestore(app);

export async function setData(data: any, store: string, id = uuidv4()) {
    const ref = doc(db, store, id);
    if (!ref) return;

    try {
        await setDoc(
            ref,
            data
        );
        data['id'] = id;
        return data;
    } catch (e) {
        console.error(e);
    }
}

export async function getData(store: string, docId: string) {
    const ref = doc(db, store, docId);
    if (!ref) return;

    try {
        return await getDoc(ref);
    } catch (e) {
        console.error(e);
    }
}

export async function updateData(updates: any, store: string, id: string) {
    const ref = doc(db, store, id);
    if (!ref) return;

    try {
        console.log(updates);
        await updateDoc(ref, updates);
    } catch (e) {

    }
}

export async function getCollection(store: string) {
    const ref = collection(db, store);
    if (!ref) return;

    try {
        const querySnapshot = await getDocs(ref);

        const docs: any[] = [];
        querySnapshot.forEach(doc => {
            docs.push({ id: doc.id, ...doc.data() });
        });
        return docs;
    } catch (e) {
        console.error(e);
    }
}