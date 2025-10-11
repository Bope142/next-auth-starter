import { UserSession } from "@/validators/users/validator.user-session";

/**
 * Mock data for user sessions
 * Used for testing and development purposes
 */

// Helper function to generate expiration dates
const generateExpiryDate = (hoursFromNow: number): string => {
  const date = new Date();
  date.setHours(date.getHours() + hoursFromNow);
  return date.toISOString().slice(0, 19).replace("T", " ");
};

// Mock Admin Session
export const mockAdminSession: UserSession = {
  user: {
    username: "admin_user",
    email: "admin@example.com",
    role: "ADMIN",
  },
  authTokens: {
    accessToken: "mock_access_token_admin_xyz123abc456def789",
    refreshToken: "mock_refresh_token_admin_rst987uvw654xyz321",
    expiresAt: generateExpiryDate(4), // 4 hours from now
    refreshExpiresAt: generateExpiryDate(168), // 7 days from now
  },
};

// Mock Manager Session
export const mockManagerSession: UserSession = {
  user: {
    username: "manager_john",
    email: "john.manager@example.com",
    role: "MANAGER",
  },
  authTokens: {
    accessToken: "mock_access_token_manager_abc789xyz456def123",
    refreshToken: "mock_refresh_token_manager_uvw321rst654xyz987",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Employee Session
export const mockEmployeeSession: UserSession = {
  user: {
    username: "employee_jane",
    email: "jane.employee@example.com",
    role: "EMPLOYEE",
  },
  authTokens: {
    accessToken: "mock_access_token_employee_def456abc123xyz789",
    refreshToken: "mock_refresh_token_employee_xyz654uvw987rst321",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Customer Session
export const mockCustomerSession: UserSession = {
  user: {
    username: "customer_bob",
    email: "bob.customer@example.com",
    role: "CUSTOMER",
  },
  authTokens: {
    accessToken: "mock_access_token_customer_xyz789def456abc123",
    refreshToken: "mock_refresh_token_customer_rst321xyz987uvw654",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Cashier Session
export const mockCashierSession: UserSession = {
  user: {
    username: "cashier_alice",
    email: "alice.cashier@example.com",
    role: "CASHIER",
  },
  authTokens: {
    accessToken: "mock_access_token_cashier_abc123def456xyz789",
    refreshToken: "mock_refresh_token_cashier_uvw987rst321xyz654",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Root Session
export const mockRootSession: UserSession = {
  user: {
    username: "root",
    email: "root@example.com",
    role: "ROOT",
  },
  authTokens: {
    accessToken: "mock_access_token_root_supersecure_xyz123abc456",
    refreshToken: "mock_refresh_token_root_supersecure_rst987uvw654",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Accountant Session
export const mockAccountantSession: UserSession = {
  user: {
    username: "accountant_mary",
    email: "mary.accountant@example.com",
    role: "ACCOUNTANT",
  },
  authTokens: {
    accessToken: "mock_access_token_accountant_def789xyz456abc123",
    refreshToken: "mock_refresh_token_accountant_xyz321rst654uvw987",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Receptionist Session
export const mockReceptionistSession: UserSession = {
  user: {
    username: "receptionist_lucy",
    email: "lucy.receptionist@example.com",
    role: "RECEPTIONIST",
  },
  authTokens: {
    accessToken: "mock_access_token_receptionist_abc456def789xyz123",
    refreshToken: "mock_refresh_token_receptionist_uvw654rst987xyz321",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Technician Session
export const mockTechnicianSession: UserSession = {
  user: {
    username: "technician_tom",
    email: "tom.technician@example.com",
    role: "TECHNICIAN",
  },
  authTokens: {
    accessToken: "mock_access_token_technician_xyz123abc789def456",
    refreshToken: "mock_refresh_token_technician_rst987xyz654uvw321",
    expiresAt: generateExpiryDate(4),
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Mock Expired Session (for testing expired token scenarios)
export const mockExpiredSession: UserSession = {
  user: {
    username: "expired_user",
    email: "expired@example.com",
    role: "EMPLOYEE",
  },
  authTokens: {
    accessToken: "mock_access_token_expired_abc123",
    refreshToken: "mock_refresh_token_expired_xyz789",
    expiresAt: generateExpiryDate(-2), // 2 hours ago (expired)
    refreshExpiresAt: generateExpiryDate(168),
  },
};

// Collection of all mock sessions
export const mockSessions = {
  admin: mockAdminSession,
  manager: mockManagerSession,
  employee: mockEmployeeSession,
  customer: mockCustomerSession,
  cashier: mockCashierSession,
  root: mockRootSession,
  accountant: mockAccountantSession,
  receptionist: mockReceptionistSession,
  technician: mockTechnicianSession,
  expired: mockExpiredSession,
};

// Default mock session (Admin)
export const mockDefaultSession = mockAdminSession;
