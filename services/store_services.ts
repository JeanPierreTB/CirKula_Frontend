import Store from "../interfaces/Store";
import StoreExtra from "../interfaces/StoreExtra";

const API_BASE_URL = "http://192.168.1.40:5271";

export async function getStores(latitude: number, longitude: number):Promise<StoreExtra[]>{
  const response = await fetch(
    `${API_BASE_URL}/api/stores?latitude=${latitude}&longitude=${longitude}`
  );

  if (!response.ok) throw new Error("Error al obtener tiendas");
  const data = await response.json();
  console.log("data",data)
  return data.stores;
}

export async function createStore(store: Store) {
  const response = await fetch(`${API_BASE_URL}/api/stores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(store),
  });

  if (!response.ok) throw new Error("Error al crear tienda");
  return await response.json();
}

export async function updateStore(id: number, store: Store) {
  const response = await fetch(`${API_BASE_URL}/api/stores/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(store),
  });

  if (!response.ok) throw new Error("Error al actualizar tienda");
  console.log("Tienda actualizada");
}

export async function deleteStore(id: number) {
  const response = await fetch(`${API_BASE_URL}/api/stores/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Error al eliminar tienda");
  console.log("Tienda eliminada");
}