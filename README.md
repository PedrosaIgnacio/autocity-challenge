# Aclaraciones
Decidi hacer uso de docker-compose para levantar la Base de Datos MySql porque la notebook en la cual realicé el desafío no tengo instalado MySql ni PhpMyAdmin.

## Pasos para levantar el proyecto
### 1. Clonar el repositorio
### 2. Instalar las dependencias del proyecto
```bash
$ npm install
```
### 3. Crear el archivo `.env`
### 4. Pegar las variables de entorno en el archivo
### 5. Levantar contenedores de docker
```bash
$ docker compose up -d
```
### 6. Una vez levantado los contenedores, correr las migraciones
```bash
$ npx prisma migrate deploy
```
### 7. Levantar el proyecto
```bash
$ npm run start:dev
```
