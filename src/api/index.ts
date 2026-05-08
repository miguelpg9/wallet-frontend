import api from "./client";
import type {
  ApiResponse,
  AuthResponse,
  PaginatedResponse,
  User,
  Category,
  Transaction,
  TransactionFilters,
  SummaryData,
  ExpenseByCategory,
  ExpenseByMonth,
  RegisterData,
  CreateTransactionData,
  UpdateTransactionData,
} from "../types";

export const authApi = {
  login: async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    return data.data;
  },

  register: async (data: RegisterData) => {
    const { data: res } = await api.post<AuthResponse>("/auth/register", data);
    return res.data;
  },

  getMe: async () => {
    const { data } = await api.get<ApiResponse<{ user: User }>>("/auth/me");
    return data.data.user;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  updateProfile: async (data: Partial<Pick<User, "firstname" | "lastname">>) => {
    const { data: res } = await api.patch<ApiResponse<{ user: User }>>(
      "/auth/profile",
      data,
    );
    return res.data.user;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    await api.patch("/auth/change-password", {
      currentPassword,
      newPassword,
    });
  },
};

export const categoryApi = {
  getAll: async () => {
    const { data } = await api.get<ApiResponse<Category[] | { items: Category[] }>>("/categories");
    const result = data.data;
    return Array.isArray(result) ? result : result.items || [];
  },

  create: async (name: string) => {
    const { data } = await api.post<ApiResponse<Category>>("/categories", {
      name,
    });
    return data.data;
  },

  update: async (id: string, name: string) => {
    const { data } = await api.patch<ApiResponse<Category>>(`/categories/${id}`, {
      name,
    });
    return data.data;
  },

  delete: async (id: string) => {
    await api.delete(`/categories/${id}`);
  },
};

export const transactionApi = {
  getAll: async (filters: TransactionFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.type) params.set("type", filters.type);
    if (filters.category_id) params.set("category_id", filters.category_id);
    if (filters.from) params.set("from", filters.from);
    if (filters.to) params.set("to", filters.to);
    if (filters.page) params.set("page", String(filters.page));
    if (filters.limit) params.set("limit", String(filters.limit));

    const { data } = await api.get<
      ApiResponse<PaginatedResponse<Transaction>>
    >(`/transactions?${params}`);
    return data.data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<ApiResponse<Transaction>>(
      `/transactions/${id}`,
    );
    return data.data;
  },

  create: async (data: CreateTransactionData) => {
    const { data: res } = await api.post<ApiResponse<Transaction>>(
      "/transactions",
      data,
    );
    return res.data;
  },

  update: async (id: string, data: UpdateTransactionData) => {
    const { data: res } = await api.patch<ApiResponse<Transaction>>(
      `/transactions/${id}`,
      data,
    );
    return res.data;
  },

  delete: async (id: string) => {
    await api.delete(`/transactions/${id}`);
  },

  getSummary: async () => {
    const { data } = await api.get<ApiResponse<SummaryData>>(
      "/transactions/summary",
    );
    return data.data;
  },

  getExpensesByCategory: async () => {
    const { data } = await api.get<ApiResponse<ExpenseByCategory[]>>(
      "/transactions/by-category",
    );
    return data.data;
  },

  getExpensesByMonth: async () => {
    const { data } = await api.get<ApiResponse<ExpenseByMonth[]>>(
      "/transactions/by-month",
    );
    return data.data;
  },
};
