package utils

import (
	"context"
	"log"

	"github.com/go-redis/redis/v8"
)

var ctx = context.Background()

// RedisClient is the Redis client instance
var RedisClient *redis.Client

// InitializeRedis initializes the Redis connection
func InitializeRedis(addr string, password string, db int) {
	RedisClient = redis.NewClient(&redis.Options{
		Addr:     addr,
		Password: password, // no password set
		DB:       db,       // use default DB
	})

	// Test the connection
	_, err := RedisClient.Ping(ctx).Result()
	if err != nil {
		log.Fatalf("Could not connect to Redis: %v", err)
	}
}

// SetValue sets a value in Redis
func SetValue(key string, value interface{}) error {
	err := RedisClient.Set(ctx, key, value, 0).Err()
	return err
}

// GetValue retrieves a value from Redis
func GetValue(key string) (string, error) {
	val, err := RedisClient.Get(ctx, key).Result()
	return val, err
}

// DeleteValue deletes a value from Redis
func DeleteValue(key string) error {
	err := RedisClient.Del(ctx, key).Err()
	return err
}

//
