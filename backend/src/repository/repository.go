package repository

import (
	"be-library-management/src/models"

	"github.com/go-redis/redis/v8"
	"gorm.io/gorm"
)

type Repository struct {
	db    *gorm.DB
	redis *redis.Client
}

func NewRepository(db *gorm.DB, redis *redis.Client) *Repository {
	return &Repository{
		db:    db,
		redis: redis,
	}
}

// User methods
func (r *Repository) CreateUser(user *models.User) error {
	return r.db.Create(user).Error
}

func (r *Repository) GetUserByID(id uint) (*models.User, error) {
	var user models.User
	err := r.db.First(&user, id).Error
	return &user, err
}

func (r *Repository) UpdateUser(user *models.User) error {
	return r.db.Save(user).Error
}

func (r *Repository) DeleteUser(id uint) error {
	return r.db.Delete(&models.User{}, id).Error
}

// Book methods
func (r *Repository) CreateBook(book *models.Book) error {
	return r.db.Create(book).Error
}

func (r *Repository) GetBookByID(id uint) (*models.Book, error) {
	var book models.Book
	err := r.db.First(&book, id).Error
	return &book, err
}

func (r *Repository) UpdateBook(book *models.Book) error {
	return r.db.Save(book).Error
}

func (r *Repository) DeleteBook(id uint) error {
	return r.db.Delete(&models.Book{}, id).Error
}

func (r *Repository) BorrowBook(userID, bookID string) error {
	// Implement logic to borrow a book (update book status, create borrowing record)
	// ...
	return nil
}

func (r *Repository) GetBorrowingHistory() ([]models.BorrowingHistory, error) {
	var history []models.BorrowingHistory
	err := r.db.Preload("Book").Preload("User").Find(&history).Error
	return history, err
}

func (r *Repository) GetFines(userID string) ([]models.Fine, error) {
	var fines []models.Fine
	err := r.db.Where("user_id = ?", userID).Find(&fines).Error
	return fines, err
}

func (r *Repository) GetUserByEmail(email string) (*models.User, error) {
	var user models.User
	err := r.db.Where("email = ?", email).First(&user).Error
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) GetAllBooks() ([]models.Book, error) {
	var books []models.Book
	err := r.db.Find(&books).Error
	return books, err
}

func (r *Repository) GetBorrowingHistoryByUser(userID string) ([]models.BorrowingHistory, error) {
	var history []models.BorrowingHistory
	err := r.db.Where("user_id = ?", userID).Preload("Book").Find(&history).Error
	return history, err
}

//
