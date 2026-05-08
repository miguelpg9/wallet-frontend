export interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    token_type: string;
    user: User;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
  code?: string;
  details?: unknown[];
}

export interface PaginatedResponse<T = unknown> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface Category {
  id: string;
  name: string;
  user_id: string;
  created_at: string;
  is_active: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  type: "income" | "expense";
  category_id: string;
  user_id: string;
  description: string | null;
  date: string;
  created_at: string;
  Category?: Category;
}

export interface TransactionFilters {
  type?: "income" | "expense";
  category_id?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface SummaryData {
  income: number;
  expense: number;
  balance: number;
}

export interface ExpenseByCategory {
  category_id: string;
  total: string;
}

export interface ExpenseByMonth {
  month: string;
  total: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface RegisterData {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

export interface CreateTransactionData {
  amount: number;
  type: "income" | "expense";
  category_id: string;
  description?: string | null;
  date: string;
}

export interface UpdateTransactionData {
  amount?: number;
  type?: "income" | "expense";
  category_id?: string;
  description?: string | null;
  date?: string;
}
