package models

import (
	"time"

	"gorm.io/gorm"
)

type Book struct {
	ID         uint   `gorm:"primaryKey" json:"id"`
	Title      string `json:"title"`
	Author     string `json:"author"`
	Status     string `json:"status"`                // e.g., available, borrowed
	BorrowerID uint   `json:"borrower_id,omitempty"` // ID of the user who borrowed the book
}

type BorrowingHistory struct {
	ID         uint `gorm:"primaryKey"`
	UserID     uint
	BookID     uint
	BorrowedAt time.Time
	ReturnedAt *time.Time
	Book       Book `gorm:"foreignKey:BookID"`
	User       User `gorm:"foreignKey:UserID"`
}

// Existing model definitions (e.g., User, Book, BorrowingHistory)

type Fine struct {
	ID        uint `gorm:"primaryKey"`
	UserID    uint
	Amount    float64
	Reason    string
	CreatedAt time.Time
	UpdatedAt time.Time
}

//


type User struct {
	ID               uint   `gorm:"primaryKey" json:"id"`
	Name             string `json:"name"`
	Email            string `gorm:"unique" json:"email"`
	Password         string `json:"password"`
	MembershipStatus string `json:"membership_status"`
	RoleID           uint   `json:"role_id"`
	Role             Role   `gorm:"foreignKey:RoleID" json:"role"`
}

type Role struct {
	ID   uint   `gorm:"primaryKey" json:"id"`
	Name string `json:"name"`
}

func (user *User) BeforeCreate(tx *gorm.DB) (err error) {
	// Hash the password before saving
	return
}

func (b *Book) BeforeCreate(tx *gorm.DB) (err error) {
	// Add any logic before creating a book record, if necessary
	return
}