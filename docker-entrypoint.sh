#!/bin/sh

echo "Waiting for database..."
until nc -z database 5432; do
  sleep 1
done

echo "Running Prisma commands..."
npm run generate
npx prismaClient migrate deploy
npm run seed

echo "Starting app..."
exec "$@"
