const API_URL = 'http://localhost:5000/api';

export async function convertFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_URL}/convert`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    let message = 'Conversion failed. Please try again.';

    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return await response.blob();
}