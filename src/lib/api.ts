const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function addProduct(formData: FormData) {
  const response = await fetch(`${API_URL}/products`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to add product');
  }

  return response.json();
}
