const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Helper to get auth token
const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("admin_token");
  }
  return null;
};

// ✅ GET ALL BLOGS
export const getAllBlogs = async () => {
  try {
    const token = getAuthToken();

    const url = `${API_BASE_URL}/blog/all`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch blogs");
    }

    return data;
  } catch (error: any) {
    console.error("❌ Error fetching blogs:", error.message);
    throw error;
  }
};

// ✅ GET BLOG BY ID
export const getBlogById = async (blog_id: number) => {
  try {
    const token = getAuthToken();

    const url = `${API_BASE_URL}/blog/${blog_id}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch blog");
    }

    return data;
  } catch (error: any) {
    console.error("❌ Error fetching blog:", error.message);
    throw error;
  }
};

// ✅ UPLOAD / CREATE BLOG (FILE UPLOAD)
export const createBlog = async (formData: FormData) => {
  try {
    const token = localStorage.getItem("admin_token");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/blog/create`,
      {
        method: "POST",
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create blog");
    }

    return data;
  } catch (error: any) {
    console.error("❌ Upload blog error:", error.message);
    throw error;
  }
};

// ✅ UPDATE BLOG
export const updateBlog = async (blog_id: number, payload: any) => {
  try {
    const token = getAuthToken();

    const response = await fetch(`${API_BASE_URL}/blog/update/${blog_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update blog");
    }

    return data;
  } catch (error: any) {
    console.error("❌ Error updating blog:", error.message);
    throw error;
  }
};

// ✅ DELETE BLOG
export const deleteBlog = async (blog_id: number) => {
  try {
    const token = getAuthToken();

    const response = await fetch(`${API_BASE_URL}/blog/delete/${blog_id}`, {
      method: "DELETE",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete blog");
    }

    return data;
  } catch (error: any) {
    console.error("❌ Error deleting blog:", error.message);
    throw error;
  }
};
