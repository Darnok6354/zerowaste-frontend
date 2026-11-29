import MyFridgeClient from "./MyFridgeClient";
import { API_URL } from "../lib/api";
import {
  getAccessToken,
  type Product,
} from "../lib/dashboard-data";

async function getFridgeProducts(
  token: string
): Promise<Product[]> {
  const params = new URLSearchParams();

  params.append("statuses", "FRESH");
  params.append("statuses", "EXPIRING_SOON");
  params.append("statuses", "EXPIRED");

  const response = await fetch(
    `${API_URL}/api/products?${params.toString()}`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log("[MyFridgeList] API status:", response.status);

  if (!response.ok) {
    throw new Error(`Products API error: ${response.status}`);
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

function FridgeError({ message }: { message: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <h2 className="font-heading font-bold text-lg text-slate-800 mb-2">
        My fridge
      </h2>

      <div className="py-8 text-center">
        <p className="text-sm text-slate-600">
          {message}
        </p>
      </div>
    </div>
  );
}

export default async function MyFridgeList() {
  console.log("[MyFridgeList] Loading started");

  try {
    const token = await getAccessToken();

    console.log("[MyFridgeList] Token available:", !!token);

    if (!token) {
      return (
        <FridgeError message="Unable to access your session." />
      );
    }

    const products = await getFridgeProducts(token);

    console.log("[MyFridgeList] Products loaded:", products.length);

    return (
      <MyFridgeClient
        initialProducts={products}
        token={token}
      />
    );
  } catch (error) {
    console.error("[MyFridgeList] Error:", error);

    return (
      <FridgeError message="Unable to load your products." />
    );
  }
}