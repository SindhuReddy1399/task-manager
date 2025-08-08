import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from './AuthProvider';


export const base_url = import.meta.env.VITE_BASE_URL;

export const tasksAxiosLogin = axios.create({
  baseURL: base_url
 
});


export const useTasksAxios = () => {
  const { token } = useContext(AuthContext);

  const instance = axios.create({
    baseURL: base_url,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return instance;
};



