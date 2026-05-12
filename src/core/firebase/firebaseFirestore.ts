// src/core/firebase/firebaseFirestore.ts

import { getFirestore } from "firebase/firestore";
import { firebaseApp } from "./firebaseApp";

export const db = getFirestore(firebaseApp);
