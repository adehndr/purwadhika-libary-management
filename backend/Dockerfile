FROM golang:1.19 AS builder

WORKDIR /app

COPY ./src .

RUN go mod tidy
RUN go build -o main .

FROM alpine:latest

WORKDIR /root/

COPY --from=builder /app/main .

CMD ["./main"]

