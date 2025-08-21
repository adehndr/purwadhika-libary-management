package main

import (
	"be-library-management/src/config"
	"be-library-management/src/models"
	"be-library-management/src/routes"
	"context"
	"log"

	"github.com/gin-gonic/gin"
	"github.com/go-redis/redis/v8"
	"github.com/spf13/viper"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var (
	db  *gorm.DB
	rdb *redis.Client
	ctx = context.Background()
)

func main() {
	// Load configuration
	config.LoadConfig()

	dsn := config.LoadConfig().PostgresURL
	var err error
	db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	// Auto migrate User and Task table
	if err := db.AutoMigrate(&models.Book{}, &models.BorrowingHistory{}, &models.Fine{}, &models.User{}, &models.Role{}); err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	rdb = redis.NewClient(&redis.Options{
		Addr:     viper.GetString("REDIS_ADDR"),
		Password: viper.GetString("REDIS_PASSWORD"),
		DB:       viper.GetInt("REDIS_DB"),
	})
	if err := rdb.Ping(ctx).Err(); err != nil {
		log.Fatalf("Failed to connect to Redis: %v", err)
	}

	// Initialize Gin router
	r := gin.Default()

	// Set up routes
	routes.SetupRoutes(r, db, rdb)

	// Start the server
	r.Run(":" + config.LoadConfig().Port) // Default port is set in config
}

//
