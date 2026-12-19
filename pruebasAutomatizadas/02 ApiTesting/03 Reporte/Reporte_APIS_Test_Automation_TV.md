# Reporte de ejecución — APIS_Reporte

**Colección:** Proyecto_API_Test_Automation_TV · **Carpeta:** APIS_Reporte
**Generado:** 2026-12-09

## 1. Resultados por petición

| Petición | Pruebas que pasaron | Pruebas que fallaron | Observación |
|---|---|---|---|
| POST auth/login - reporte - 200 | 2 (Código 200; la respuesta trae usuario con id) | 0 | OK |
| GET auth/status - reporte - 200 | 3 (Código 200; authenticated es booleano; el usuario trae id) | 0 | OK |
| GET guestbook - reporte - 200 | 3 (Código 200; total es número; entries es arreglo) | 0 | OK |
| POST guestbook - reporte - 201 | 2 (Código 201; la entrada trae id) | 0 | OK |
| POST guestbook/bulk - reporte - 201 | 3 (Código 201; entries es arreglo; el lote tiene al menos una entrada) | 0 | OK |
| PUT guestbook/:id - reporte - 200 | 2 (Código 200; la respuesta trae mensaje) | 0 | OK |
| DELETE guestbook/:id - reporte - 200 | 2 (Código 200; la respuesta trae mensaje) | 0 | OK |
| GET users - reporte - 200 | 3 (Código 200; users es arreglo; hay al menos un usuario) | 0 | OK |
| GET users/:id - reporte - 200 | 3 (Código 200; el usuario trae id; el usuario trae email) | 0 | OK |
| PUT user/:id - reporte - 200 | 2 (Código 200; la respuesta trae mensaje) | 0 | OK |
| POST validate-email - reporte - 200 | 3 (Código 200; valid es booleano; la respuesta trae mensaje) | 0 | OK |
| **Total** | **28** | **0** | — |

## 2. Resumen

- Hubo **28 pruebas** en total, repartidas en **11 peticiones**.
- **Pasaron las 28.**
- **Fallaron 0** (ninguna prueba falló en esta ejecución).

## 3. Detalle de pruebas fallidas

No hubo pruebas fallidas en esta ejecución, así que no hay nada que diagnosticar (ni petición, ni esperado, ni respuesta recibida, ni causa que analizar).
