package routes

import (
	"be-library-management/src/controllers"
	"be-library-management/src/middleware"
	"be-library-management/src/repository"

	"github.com/gin-gonic/gin"
	"github.com/go-redis/redis/v8"
	"gorm.io/gorm"
)

func SetupRoutes(router *gin.Engine, db *gorm.DB, redisClient *redis.Client) {
	api := router.Group("/api")

	// Authentication routes
	repo := repository.NewRepository(db, redisClient)
	authController := controllers.NewAuthController(repo)
	adminController := controllers.NewAdminController(repo)
	userController := controllers.NewUserController(repo)
	api.POST("/auth/login", authController.Login)
	api.POST("/auth/register", authController.Register)

	// Admin routes
	admin := api.Group("/admin")
	admin.Use(middleware.AuthMiddleware())
	{
		// admin.POST("/books", adminController.CreateBook)
		admin.GET("/books", adminController.ViewBooks)
		admin.PUT("/books/:id", adminController.UpdateBook)
		admin.DELETE("/books/:id", adminController.DeleteBook)
		admin.GET("/borrowing-history", adminController.ViewBorrowingHistory)
	}

	// User routes
	user := api.Group("/user")
	user.Use(middleware.AuthMiddleware())
	{
		user.POST("/borrow/:bookId", userController.BorrowBook)
		user.GET("/borrowing-history", userController.ViewBorrowingHistory)
		user.GET("/fines", userController.CheckFines)
	}
}

//
