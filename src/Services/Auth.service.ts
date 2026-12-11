import axios from "axios";
import { BASE_URL } from "../constant/environment";
import type { FormValues } from "../Type/ath.type";

export async function signUp(dataForm: FormValues) {
  const { data } = await axios.post(`${BASE_URL}/users/signup`, dataForm, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return data;
}
