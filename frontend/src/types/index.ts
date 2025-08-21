/**
 * Represents a Book in the library system.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  /**
   * Status of the book (e.g., 'available', 'borrowed').
   */
  status: string;
  /**
   * Optional ID of the user who borrowed the book.
   * Corresponds to `BorrowerID` with `json:"borrower_id,omitempty"` in Go.
   */
  borrower_id?: number;
}

/**
 * Represents a user role in the system.
 * This is an inferred interface as the Go struct for Role was not provided,
 * but it's needed for the User interface.
 */
export interface Role {
  id: number;
  name: string; // Assuming a 'Name' field for the Role
}

/**
 * Represents a User in the library system.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  membership_status: string;
  role_id: number;
  role: Role; // Nested Role interface
  // The 'Password' field is excluded as per `json:"-"` tag in Go.
}

/**
 * Represents a record of a book borrowing event.
 */
export interface BorrowingHistory {
  id: number;
  userId: number;
  bookId: number;
  /**
   * Timestamp when the book was borrowed, typically an ISO 8601 string.
   */
  borrowedAt: string;
  /**
   * Optional timestamp when the book was returned, typically an ISO 8601 string or null.
   */
  returnedAt?: string | null;
  book: Book; // Nested Book interface
  user: User; // Nested User interface
}

/**
 * Represents a fine issued to a user.
 */
export interface Fine {
  id: number;
  userId: number;
  amount: number;
  reason: string;
  /**
   * Timestamp when the fine was created, typically an ISO 8601 string.
   */
  createdAt: string;
  /**
   * Timestamp when the fine was last updated, typically an ISO 8601 string.
   */
  updatedAt: string;
}