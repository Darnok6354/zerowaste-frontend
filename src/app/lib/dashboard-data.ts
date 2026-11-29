import "server-only";

import { cache } from "react";
import { createClient } from "./server";
import { API_URL } from "./api";

export interface Product {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  status: string;
  expirationDate?: string | null;
  imageUrl?: string | null;
  lifecycleStatus?: string;
  masterProductId: number;
  location: string;
}

// Współdzielony token podczas renderowania strony
export const getAccessToken = cache(async () => {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return data.session?.access_token;
});

// Współdzielona lista produktów
export const getDashboardProducts = cache(
  async (): Promise<Product[]> => {
    const token = await getAccessToken();

    if (!token) {
      throw new Error("No active session");
    }

    const response = await fetch(
      `${API_URL}/api/products?size=1000`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(
        `Products API error: ${response.status}`
      );
    }

    const data = await response.json();

    const products = Array.isArray(data)
      ? data
      : data.content;

    if (!Array.isArray(products)) {
      throw new Error("Invalid products response");
    }

    return products;
  }
);