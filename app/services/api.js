import axios from "axios";

// Create separate API instances for read and write operations
const readApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

const writeApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Request interceptor for READ operations (GET requests)
readApi.interceptors.request.use(
  (config) => {
    const readToken = process.env.NEXT_PUBLIC_STRAPI_READ_TOKEN;
    if (readToken) {
      config.headers.Authorization = `Bearer ${readToken}`;
    } else {
      console.warn("STRAPI READ TOKEN is missing from environment variables");
    }

    return config;
  },
  (error) => {
    console.error("Read API request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Request interceptor for WRITE operations (POST requests)
writeApi.interceptors.request.use(
  (config) => {
    const writeToken = process.env.NEXT_PUBLIC_STRAPI_WRITE_TOKEN;
    if (writeToken) {
      config.headers.Authorization = `Bearer ${writeToken}`;
    } else {
      console.warn("STRAPI WRITE TOKEN is missing from environment variables");
    }

    // Set Content-Type for POST requests
    if (!config.headers["Content-Type"]) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => {
    console.error("Write API request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor for READ operations
readApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("READ API Error:", {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
    });
    return Promise.reject(error);
  }
);

// Response interceptor for WRITE operations
writeApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("WRITE API Error:", {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
    });

    if (error.response?.status === 403) {
      console.error(
        "Write operation forbidden - Check write token permissions"
      );
    }

    return Promise.reject(error);
  }
);

export const getProducts = async (page = 1, pageSize, searchQuery = "") => {
  try {
    const searchFilter = searchQuery
      ? `&filters[Name][$containsi]=${searchQuery}`
      : "";
    const response = await readApi.get(
      `/api/products?populate=*&pagination[page]=${page}&pagination[pageSize]=${pageSize}${searchFilter}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getProductBySlug = async (slug) => {
  try {
    const response = await readApi.get(`/api/products`, {
      params: {
        "filters[slug][$eq]": slug,
        "populate[0]": "Image",
        "populate[1]": "categories",
        "populate[2]": "downloadCatalog",
        "populate[3]": "downloadTDS",
        "populate[4]": "downloadSDS",
        "populate[5]": "materialCompatibility",
        "populate[6]": "variations",
        "populate[7]": "variations.productImg",
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with slug ${slug}:`, error);
    throw error;
  }
};

export const getProductsByCategory = async (
  categorySlug,
  page = 1,
  pageSize = 25,
  searchQuery = ""
) => {
  try {
    const searchFilter = searchQuery
      ? `&filters[Name][$containsi]=${searchQuery}`
      : "";
    const response = await readApi.get(
      `/api/products?populate=*&filters[categories][slug][$eq]=${categorySlug}&pagination[page]=${page}&pagination[pageSize]=${pageSize}${searchFilter}`
    );
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching products for category ${categorySlug}:`,
      error
    );
    throw error;
  }
};

export const getRelatedProductsByCategory = async (
  categorySlug,
  excludeProductSlug,
  limit = 5
) => {
  try {
    const response = await readApi.get(`/api/products`, {
      params: {
        populate: "*",
        "filters[categories][slug][$eq]": categorySlug,
        "filters[slug][$ne]": excludeProductSlug,
        "pagination[limit]": limit,
      },
    });
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching products for category ${categorySlug}:`,
      error
    );
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await readApi.get("/api/categories?sort=name:asc");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export const getTopSellingProducts = async () => {
  try {
    const response = await readApi.get(
      "/api/top-selling-products?populate[products][populate]=Image"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching top selling products:", error);
    throw error;
  }
};

export const getNewArrivalsProduct = async () => {
  try {
    const response = await readApi.get(
      "/api/new-arrivals?populate[products][populate]=Image"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching New Arrivals products:", error);
    throw error;
  }
};

export const getBlogs = async (page = 1, pageSize = 25, searchQuery = "") => {
  try {
    const searchFilter = searchQuery
      ? `&filters[Title][$containsi]=${searchQuery}`
      : "";
    const response = await readApi.get(
      `/api/blogs?populate=*&sort=createdAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}${searchFilter}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
};

export const getLatestBlogs = async (limit = 3) => {
  try {
    const response = await readApi.get(
      `/api/blogs?populate=*&sort=createdAt:desc&pagination[limit]=${limit}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching latest blogs:", error);
    throw error;
  }
};

export const getRelatedBlogs = async (
  categorySlug,
  excludeBlogSlug,
  limit = 3
) => {
  try {
    // Check if categorySlug exists
    if (!categorySlug) {
      console.warn("No category slug provided for related blogs");
      return { data: [] };
    }

    const response = await readApi.get(`/api/blogs`, {
      params: {
        populate: "*",
        "filters[category][slug][$eq]": categorySlug,
        "filters[Slug][$ne]": excludeBlogSlug,
        "pagination[limit]": limit,
        sort: "createdAt:desc",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching related blogs:", error);
    console.error("Error details:", error.response?.data || error.message);
    return { data: [] }; // Return empty data instead of throwing
  }
};

export const getBlogBySlug = async (slug) => {
  try {
    const response = await readApi.get(`/api/blogs`, {
      params: {
        populate: "*",
        "filters[Slug][$eq]": slug,
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching blog with slug ${slug}:`, error);
    throw error;
  }
};

export const marqueetext = async () => {
  try {
    const response = await readApi.get("/api/marquee-text");
    return response.data;
  } catch (error) {
    console.error("Error fetching marquee text:", error);
    throw error;
  }
};

export const sendEmail = async (formData) => {
  try {
    const response = await writeApi.post("/api/contacts", {
      data: formData,
    });
    return response.data;
  } catch (error) {
    console.error("Error sending contact email:", {
      status: error.response?.status,
      message: error.message,
    });

    if (error.response?.status === 403) {
      throw new Error(
        "Permission denied. Please check WRITE token permissions for contact endpoint."
      );
    }

    throw error;
  }
};

export const inquirySendEmail = async (formData) => {
  try {
    const response = await writeApi.post("/api/inquiries", formData);
    return response.data;
  } catch (error) {
    console.error("Error sending inquiry email:", {
      status: error.response?.status,
      message: error.message,
    });

    if (error.response?.status === 403) {
      throw new Error(
        "Permission denied. Please check WRITE token permissions for inquiry endpoint."
      );
    }

    throw error;
  }
};

// Newsletter subscription (check for duplicates first)
export const subscribeNewsletter = async (email) => {
  try {
    // First, check if email already exists using READ token
    const checkResponse = await readApi.get("/api/newsletters", {
      params: {
        "filters[email][$eq]": email,
        "pagination[limit]": 1,
      },
    });

    // If email already exists, return already subscribed
    if (checkResponse.data?.data && checkResponse.data.data.length > 0) {
      return { ok: false, code: "already", message: "Already subscribed" };
    }

    // Email doesn't exist, create new subscription using WRITE token
    const response = await writeApi.post("/api/newsletters", {
      data: { email },
    });

    return { ok: true, data: response.data };
  } catch (error) {
    // Handle any other errors
    const status = error?.response?.status;
    const payload = error?.response?.data;
    const message = payload?.error?.message || payload?.message || "";

    console.error("Newsletter subscription error:", {
      status,
      message: error.message,
      email,
    });

    if (status === 403) {
      const generic =
        "Permission denied. Please check WRITE token permissions for newsletter endpoint.";
      return { ok: false, code: "error", message: generic };
    }

    const generic = message || "Subscription failed";
    return { ok: false, code: "error", message: generic };
  }
};
