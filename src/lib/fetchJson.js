export async function fetchJson(url, options, errorMessage) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(errorMessage);
    }
    return await response.json();
  } catch (errorMessage) {
    if (errorMessage.name === "AbortError") {
      return;
    }

    console.error("Failed fetch data:", errorMessage);
    throw errorMessage;
  }
}
