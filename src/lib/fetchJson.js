export async function fetchJson(url, options, errorMessage) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}
