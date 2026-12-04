# Taller Frontend & Backend for Frontend - Feriados de Chile

## 1. Descripción

Este proyecto consulta los feriados nacionales de Chile usando la API pública de Boostr.

La solución tiene dos proyectos separados:

- `bff-service`: backend desarrollado con NestJS. Consulta la API externa, transforma los datos y entrega una respuesta adaptada.
- `frontend-client`: frontend desarrollado con React 19, Vite y Material UI. Consume solamente el BFF.

## 2. Integrantes

Completar antes de entregar:

| Nombre completo | Rol USM | Correo |
|---|---|---|
| Sebastian Miranda | 19941187-k | sebastian.mirandat@sansano.usm.cl |

## 3. Requisitos

Instalar Node.js en una versión LTS reciente y npm.

## 4. Ejecutar el backend

Abrir una terminal dentro de `bff-service` y ejecutar:

```bash
npm install
npm run start:dev
```

El backend queda disponible en:

`http://localhost:3000/api/feriados`

## 5. Ejecutar el frontend

Abrir otra terminal dentro de `frontend-client` y ejecutar:

```bash
npm install
npm run dev
```

Vite mostrará una dirección local, normalmente:

`http://localhost:5173`

Abrir esa dirección en el navegador.

## 6. Arquitectura y funcionamiento

1. El usuario abre la ruta `/implementacion`.
2. React ejecuta `cargarFeriados()` desde el Context API.
3. El servicio `bffClient.js` consulta `GET http://localhost:3000/api/feriados`.
4. NestJS recibe la petición en `HolidaysController`.
5. `HolidaysService` consulta la API externa usando Axios.
6. `holiday.mapper.ts` transforma los datos externos al DTO del frontend.
7. El BFF devuelve los datos adaptados a React.
8. React comparte los datos mediante `DataProvider` y los muestra en tarjetas y tabla.

**Importante:** el frontend no llama directamente a Boostr API. Todas las consultas externas pasan por el BFF.

## 7. DTO y Mapper

- `holiday-api.dto.ts`: describe los campos originales de la API externa.
- `holiday-client.dto.ts`: describe los campos limpios que necesita la interfaz.
- `holiday.mapper.ts`: cambia los nombres, calcula los días restantes y determina si el feriado cae lunes o viernes.

## 8. Resiliencia y fallback

Si la API externa falla o supera el tiempo de espera, el servicio captura el error y entrega una respuesta estructurada con `usandoFallback: true` y una lista vacía. Así el servidor no se cae y el frontend puede mostrar un aviso.

## 9. Rutas

- `/`: página de bienvenida, descripción de la API e integrantes.
- `/implementacion`: tarjetas, tabla, actualización y estados de carga/error.

## 10. Pauta de evaluación cubierta

- Arquitectura BFF con controlador, servicio y Axios.
- DTO externo, DTO de cliente y Mapper.
- Manejo de errores y fallback.
- React Router con las dos rutas solicitadas.
- Separación Container / Presentational.
- Context API mediante Provider.
- Material UI: AppBar, Cards, Table, Chip, Alert y CircularProgress.
- Bootstrap Grid para distribuir las tarjetas.
- Botón de actualización.
- README con instrucciones de ejecución.

## 11. Comprobación antes de entregar

- [ ] Completar nombres, roles y correos en HomeContainer.jsx y README.md.
- [ ] Ejecutar backend y frontend en terminales separadas.
- [ ] Probar `http://localhost:3000/api/feriados`.
- [ ] Probar las rutas `/` y `/implementacion`.
- [ ] Presionar Actualizar y comprobar que aparece el indicador de carga.
- [ ] Revisar que el repositorio GitHub tenga ambos proyectos y el README.
- [ ] Realizar el último commit antes de la hora límite indicada por el profesor.

## 12. Nota sobre la API

La pauta propone `https://api.boostr.cl/holidays.json` y los campos `date`, `title`, `type` e `inalienable`. El servicio contempla tanto una respuesta que sea un arreglo directo como una respuesta que incluya el arreglo dentro de `data`. Si el proveedor cambia su formato, se debe ajustar la lectura en `holidays.service.ts`.
