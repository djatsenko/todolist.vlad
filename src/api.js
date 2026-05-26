// In development we use CRA proxy (/users, /tasks) to avoid browser CORS issues.
// Optional override: REACT_APP_API_BASE_URL=http://demo2.z-bit.ee
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";
export const TOKEN_STORAGE_KEY = "access_token";

export const getStoredToken = () => localStorage.getItem(TOKEN_STORAGE_KEY) || "";

export const toUiTask = (task) => ({
  ...task,
  completed: Boolean(task.marked_as_done),
});

export const getErrorMessage = async (response) => {
  try {
    const data = await response.json();
    if (data?.errors && typeof data.errors === "object") {
      const details = Object.entries(data.errors)
        .map(([field, messages]) => {
          const normalized = Array.isArray(messages) ? messages.join(", ") : String(messages);
          return `${field}: ${normalized}`;
        })
        .join(" | ");

      if (details) {
        return details;
      }
    }

    return data?.message || response.statusText || "Request failed";
  } catch {
    return response.statusText || "Request failed";
  }
};
