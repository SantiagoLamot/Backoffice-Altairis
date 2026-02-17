# 🏨 Backoffice Viajes Altairis - MVP

Este proyecto es un **MVP de backoffice** para la gestión de hoteles, habitaciones, disponibilidad e inventario de reservas.
Fue desarrollado como propuesta técnica para mostrar cómo modernizar la operación interna de Altairis.

---

## 🚀 Tecnologías utilizadas

   ### 🔧 Backend
   - ASP.NET Core 8 (API REST)
   - Entity Framework Core (ORM)
   - C# con patrones de arquitectura (CQRS, Repository, Dependency Injection)

   ### 🎨 Frontend
   - Next.js 14
   - React 18
   - React Bootstrap
   - TypeScript

   ### 🗄️ Base de datos
   - PostgreSQL

   ### 📦 Infraestructura
   - Docker
   - Docker Compose

---

## 📦 Funcionalidades

- **Hoteles**
  - Alta y consulta de hoteles
- **Habitaciones**
  - Gestión de tipos de habitación asociados a cada hotel
- **Disponibilidad**
  - Registro de disponibilidad de habitaciones por lote
  - Consulta de inventario filtrado por hotel
- **Reservas**
  - Alta y consulta de reservas
  - Registro de titular (nombre completo y documento)
  - Validación de fechas según disponibilidad
- **Dashboard inicial**
  - Acceso rápido a cada módulo desde la pantalla principal
- **Datos iniciales**
  - Se cargan automáticamente al levantar el proyecto para pruebas

---

## 🛠️ Requisitos

- Tener **Docker** y **Docker Compose** instalados en la máquina.
- No se requieren dependencias adicionales: el proyecto se levanta completo en contenedores.

---

## ▶️ Cómo ejecutar

1. Clonar el repositorio:
   - en terminal bash:
      git clone https://github.com/SantiagoLamot/Backoffice-Altairis.git
      cd Backoffice-Altairis

2. Levantar los servicios con Docker Compose:
   - en terminal bash, ya en la carpera raiz del proyecto \Backoffice-Altairis :
      docker-compose up --build

3. Acceder desde el navegador:
   Frontend: http://localhost:3000
   Backend API: http://localhost:5000/api

   Gracias por su tiempo Santiago Lamot. -