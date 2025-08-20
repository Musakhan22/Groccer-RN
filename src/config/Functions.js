import '@react-native-firebase/auth';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';

const auth = getAuth();

export function RegisterUser(email, password) {
  const register = createUserWithEmailAndPassword(auth, email, password).then(
    res => {
      console.log('User Created', res);
    },
  );
  return register;
}
export function LoginUser(email, password) {
  try {
    console.log('DATA:', email, password);
    const login = signInWithEmailAndPassword(auth, email, password).then(
      res => {
        console.log('User LoggedIn', res);
      },
    );
    return login;
  } catch (error) {
    console.error('error', error);
  }
}
