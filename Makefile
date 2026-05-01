install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

test:
	pnpm test

lint:
	pnpm lint

docker-up:
	docker compose up --build

docker-down:
	docker compose down --remove-orphans
