import {getAuth, createUserWithEmailAndPassword} from 'firebase/auth';
import {setData} from './store';

type UserData = {
    username: string,
    tutor: boolean
};

const auth = getAuth();
export function CreateUser(name:string, email: string, password: string, code: string) {
    const isTutor = code === import.meta.env.VITE_CODE;
    const data: UserData = {
        username: name,
        tutor: isTutor
    }
    console.log(isTutor);
}