import axios from 'axios';
import { ResponceNotes } from './types';
axios.defaults.baseURL = 'https://next-v1-notes-api.goit.study/';


export const getNotes = async () => {
  const { data } = await axios.get<ResponceNotes>('/notes');
  return data;
};
