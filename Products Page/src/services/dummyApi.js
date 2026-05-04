export async function fetchproducts() {
  const url ='https://dummyjson.com/products'

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch product data");
  }

  return res.json();
}