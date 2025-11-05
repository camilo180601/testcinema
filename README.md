# 🎬 Cinema Service API

Microservicio backend desarrollado en **Node.js + Express + Sequelize** para la gestión de una cartelera de cine, incluyendo películas (sincronizadas desde TMDB), funciones, disponibilidad de sillas y reservas de boletas.

---

## 📘 Descripción del proyecto

Este servicio permite:
- Sincronizar películas desde la API de **The Movie Database (TMDB)**.  
- Crear funciones de cine con validación de duplicados por sala y horario.  
- Consultar disponibilidad de sillas por función.  
- Realizar reservas de boletas sin sobrepasar la capacidad.  
- Ejecutar transacciones con control de concurrencia.  
- Correr el backend de forma local o contenerizada con Docker y Kubernetes.

---

## 🧱 Stack técnico

- **Node.js 18+ / Express**
- **Sequelize ORM (MySQL)**
- **Jest** (tests unitarios)
- **Docker / Docker Compose**
- **Kubernetes (Deployment + Service + ConfigMap + Ingress opcional)**

---

## ⚙️ Instalación local

### 1️⃣ Clonar el repositorio
```bash
git clone https://bitbucket.org/tu_usuario/cinema-service.git
cd cinema-service
```

### 2️⃣ Configurar entorno
Crea un archivo `.env`:
```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=cinema
TMDB_API_KEY=TU_API_KEY_TMDB
TMDB_BASE_URL=https://api.themoviedb.org/3
```

> ⚠️ Usa tu **API Key v3** o Token v4 (Bearer) de TMDB.  
> Si usas v4, el servicio detecta el formato y envía el header `Authorization: Bearer`.

### 3️⃣ Instalar dependencias
```bash
npm install
```

### 4️⃣ Crear la base y ejecutar migraciones
```bash
npx sequelize-cli db:create --config config/config.js --env development
npx sequelize-cli db:migrate --config config/config.js --env development
```

### 5️⃣ Iniciar el servidor
```bash
npm run dev
```

El servicio correrá en `http://localhost:3000`

---

## 🐳 Ejecución con Docker

### 1️⃣ Construir y levantar contenedores
```bash
docker compose up --build
```

### 2️⃣ Correr migraciones dentro del contenedor
```bash
docker compose exec api npx sequelize-cli db:migrate
```

---

## ☸️ Despliegue en Kubernetes

### Archivos incluidos
- `deployment.yaml`
- `service.yaml`
- `configmap.yaml` (opcional)
- `ingress.yaml` (opcional)

### Pasos básicos
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

Verifica que el servicio esté corriendo:
```bash
kubectl get pods
kubectl get services
```

> Puedes exponer el puerto 3000 o usar un Ingress Controller (NGINX) para acceso externo.

---

## 🧩 Migraciones Sequelize

Las migraciones se encuentran en `/migrations`.  
Para ejecutarlas o revertirlas:

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:migrate:undo
```

---

## ☁️ (Opcional) Despliegue en AWS

### A. AWS ECR + EKS (simplificado)

1. **Build y push de imagen**
```bash
aws ecr create-repository --repository-name cinema-service
docker build -t cinema-service .
docker tag cinema-service:latest <aws_account_id>.dkr.ecr.<region>.amazonaws.com/cinema-service:latest
docker push <aws_account_id>.dkr.ecr.<region>.amazonaws.com/cinema-service:latest
```

2. **Deploy en EKS**
```bash
kubectl apply -f k8s/
kubectl get svc
```

3. **Ver logs**
```bash
kubectl logs -f deployment/cinema-api
```

---

## 🧪 Pruebas unitarias

Correr Jest en entorno test:
```bash
npm test
```

---

## 📫 Endpoints principales

| Método | Endpoint | Descripción |
|--------|-----------|-------------|
| `POST` | `/movies/sync?category=popular` | Sincroniza películas desde TMDB |
| `GET`  | `/movies?category=popular` | Lista películas por categoría |
| `POST` | `/screenings` | Crea una función de cine |
| `GET`  | `/screenings/:id/availability` | Consulta disponibilidad de sillas |
| `POST` | `/screenings/:id/reservations` | Reserva una boleta |
| `GET`  | `/health` | Verifica el estado del servicio |

---

## 👨‍💻 Autor

Desarrollado como parte de la **Prueba Técnica – Desarrollador Backend Node.js**  
**Stack:** Node.js · Sequelize · MySQL · Docker · Jest · Kubernetes  
**Tiempo estimado:** 1h30 (sin cortes, grabado con Loom)
