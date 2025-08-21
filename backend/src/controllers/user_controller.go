package controllers

import (
	"be-library-management/src/repository"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type UserController struct {
	repo *repository.Repository
}

type UserControllerInterface interface {
	BorrowBook(c *gin.Context)
	ViewBorrowingHistory(c *gin.Context)
	CheckFines(c *gin.Context)
}

func NewUserController(repo *repository.Repository) *UserController {
	return &UserController{repo: repo}
}

func (uc *UserController) BorrowBook(c *gin.Context) {
	var borrowRequest struct {
		BookID uint `json:"book_id" binding:"required"`
	}
	if err := c.ShouldBindJSON(&borrowRequest); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID := c.MustGet("userID").(uint)
	if err := uc.repo.BorrowBook(fmt.Sprintf("%d", userID), fmt.Sprintf("%d", borrowRequest.BookID)); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not borrow book"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Book borrowed successfully"})
}

func (uc *UserController) ViewBorrowingHistory(c *gin.Context) {
	history, err := uc.repo.GetBorrowingHistory()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve borrowing history"})
		return
	}

	c.JSON(http.StatusOK, history)
}

func (uc *UserController) CheckFines(c *gin.Context) {
	userID := c.MustGet("userID").(string)
	fines, err := uc.repo.GetFines(userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve fines"})
		return
	}

	c.JSON(http.StatusOK, fines)
}

//
