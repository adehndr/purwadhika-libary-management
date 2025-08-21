package controllers

import (
	"be-library-management/src/models"
	"be-library-management/src/repository"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type AdminControllerInterface interface {
	CreateSubscription(c *gin.Context)   // Create a new subscription
	ViewBooks(c *gin.Context)            // View all books
	UpdateBook(c *gin.Context)           // Update book details
	DeleteBook(c *gin.Context)           // Delete a book
	ViewBorrowingHistory(c *gin.Context) // View borrowing history
}

type AdminController struct {
	Repo *repository.Repository
}

func NewAdminController(repo *repository.Repository) *AdminController {
	return &AdminController{Repo: repo}
}

func (ac *AdminController) CreateSubscription(c *gin.Context) {
	var user models.User
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if err := ac.Repo.CreateUser(&user); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not create subscription"})
		return
	}
	c.JSON(http.StatusCreated, user)
}

func (ac *AdminController) ViewBooks(c *gin.Context) {
	books, err := ac.Repo.GetAllBooks()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve books"})
		return
	}
	c.JSON(http.StatusOK, books)
}

func (ac *AdminController) UpdateBook(c *gin.Context) {
	var book models.Book
	if err := c.ShouldBindJSON(&book); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if err := ac.Repo.UpdateBook(&book); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not update book"})
		return
	}
	c.JSON(http.StatusOK, book)
}

func (ac *AdminController) DeleteBook(c *gin.Context) {
	idStr := c.Param("id")
	// Convert idStr to uint
	var idUint uint
	_, err := fmt.Sscanf(idStr, "%d", &idUint)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid book ID"})
		return
	}
	if err := ac.Repo.DeleteBook(idUint); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not delete book"})
		return
	}
	c.JSON(http.StatusNoContent, nil)
}

//

func (ac *AdminController) ViewBorrowingHistory(c *gin.Context) {
	history, err := ac.Repo.GetBorrowingHistory()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve borrowing history"})
		return
	}
	c.JSON(http.StatusOK, history)
}

//
