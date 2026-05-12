import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../../core/firebase/firebaseFirestore";
import {
  FinancialEventDoc,
  FinancialEventType,
} from "../../../types/financialEvent.types";

/**
 * Path helper:
 * users/{uid}/financialEvents
 */
const getFinancialEventsCollectionRef = (uid: string) => {
  return collection(db, "users", uid, "financialEvents");
};

interface LogFinancialEventParams {
  uid: string;
  type: FinancialEventType;
  amount?: number;
  referenceId?: string;
  monthId?: string;
  metadata?: Record<string, any>;
}

/**
 * Logs a structured financial behavioral event.
 * This does NOT affect any calculations.
 * Purely analytical for future AI layer.
 *
 * 🔒 RULE:
 * Never write undefined values to Firestore.
 */
export const logFinancialEvent = async ({
  uid,
  type,
  amount,
  referenceId,
  monthId,
  metadata,
}: LogFinancialEventParams): Promise<void> => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  if (!type) {
    throw new Error("Financial event type is required.");
  }

  const ref = getFinancialEventsCollectionRef(uid);

  /**
   * 🔒 IMPORTANT:
   * Firestore does NOT allow undefined values.
   * Only attach optional fields if they are defined.
   */
  const eventPayload: Partial<Omit<FinancialEventDoc, "id">> = {
    type,
    createdAt: serverTimestamp() as any,
  };

  if (typeof amount === "number") {
    eventPayload.amount = amount;
  }

  if (referenceId) {
    eventPayload.referenceId = referenceId;
  }

  if (monthId) {
    eventPayload.monthId = monthId;
  }

  if (metadata && Object.keys(metadata).length > 0) {
    eventPayload.metadata = metadata;
  }

  await addDoc(ref, eventPayload);
};
