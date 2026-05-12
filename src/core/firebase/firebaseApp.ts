// src/core/firebase/firebaseApp.ts

import { initializeApp } from "firebase/app";
import { firebaseConfig } from "./firebaseConfig";

export const firebaseApp = initializeApp(firebaseConfig);
