# 🧪 Laboratorio: Despliegue de Microservicios con Aislamiento de Red y Multi-staging

## 1. Contexto del Proyecto

La empresa **TechLogistics** necesita desplegar su nuevo sistema de gestión de inventario.  
A diferencia de despliegues básicos, este requiere un **alto nivel de seguridad** y **optimización de imágenes**.

Disponéis del código fuente en un repositorio Git con dos carpetas:

- `/gateway` → Node.js (API Gateway)
- `/proxy` → Nginx + HTML de monitorización

🎯 **Objetivo**: Orquestar el sistema para que sea **resistente, ligero y seguro**, cumpliendo con los estándares de **Docker Avanzado**.

---

## 2. Requisitos Técnicos

### A. Backend (API Gateway - Node.js)

Debéis crear un `Dockerfile` en la carpeta `/gateway` que implemente **Multi-stage Build**:

#### Stage 1 – Build
- Usar la imagen base `node:20-alpine`
- Copiar los archivos de dependencias (package*.json)
- Instalar los paquetes necesarios (npm install)

#### Stage 2 – Production
- Copiar **solo** los `node_modules` y el código fuente desde la etapa anterior
- Se tiene que publicar por el puerto 3000
- Para poder lanzar el programa hay que ejecutar `node` y llamar al fichero de ejecución principal

---

### B. Base de Datos (Persistencia)

- Usar **MongoDB 6**
- Debe utilizar un **volumen con nombre** para persistencia de datos
- ❌ No debe exponer puertos al host

---

### C. Proxy Inverso (Nginx)

Crear un `Dockerfile` para Nginx que:

- Use la imagen `nginx:alpine`
- Copie un archivo de configuración personalizada `nginx.conf`
- Actúe como **punto único de entrada**
- Sirva un **panel de control estático** integrado en el proxy

---

## 3. Arquitectura de Red (Docker Compose)

Debéis configurar un archivo `docker-compose.yml` que orqueste **tres servicios** con **aislamiento de red estricto**.

⚠️ **Nota Crítica**

- El servicio `database` (mongo):
  - Solo debe pertenecer a la red `backend-net` (internal como en VBox)
  - ❌ No debe ser accesible desde el proxy
  - ❌ No debe ser accesible desde el navegador

---

## 4. Instrucciones de Entrega

El archivo `docker-compose.yml` debe cumplir con lo siguiente:

### Variables de Entorno
- Usar una variable de entorno para la URL de conexión a MongoDB  
  ```env
  MONGO_URL=mongodb://database:27017/inventario

### Dependencias
- El api-gateway debe esperar a que la database esté lista.

### Puertos
- Solo el puerto 80 (Proxy) debe ser accesible desde localhost

### Redes
- `proxy` --> frontend-net (bridge)
- `gateway` --> frontend-net (bridge) - backend-net (internal)
- `database` --> backend-net (internal)
