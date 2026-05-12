// src/core/firebase/firebaseAuth.ts

import { getAuth } from "firebase/auth";
import { firebaseApp } from "./firebaseApp";

export const auth = getAuth(firebaseApp);
