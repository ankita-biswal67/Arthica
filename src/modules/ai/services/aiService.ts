import { getAuth } from "firebase/auth";

const BASE_URL = "https://arthica-backend.onrender.com";

/**
 * ================================
 * 🔹 Conversational AI (Chat)
 * Endpoint: POST /chat
 * ================================
 */
export const askAI = async (message: string): Promise<string> => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    const token = await user.getIdToken();

    const response = await fetch(`${BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token, // backend supports raw token
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.detail || "AI request failed");
    }

    return data.reply;

  } catch (error: any) {
    console.error("Chat AI Error:", error);
    return "Something went wrong while contacting Arthica.";
  }
};


/**
 * ================================
 * 🔹 Monthly Insight Engine
 * Endpoint: POST /ai/generate-insight
 * ================================
 */
export const getMonthlyInsight = async () => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    const token = await user.getIdToken();

    const response = await fetch(
      `${BASE_URL}/ai/generate-insight`,
      {
        method: "POST",
        headers: {
          "Authorization": token,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.detail || "Insight generation failed");
    }

    return data;

  } catch (error) {
    console.error("Insight Engine Error:", error);
    return null;
  }
};