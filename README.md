# Automatización E2E - SauceDemo (Playwright + TypeScript)

Suite de pruebas automatizadas End-to-End (E2E) sobre [SauceDemo](https://www.saucedemo.com/), desarrollada con **Playwright** y **TypeScript** aplicando el patrón **Page Object Model (POM)**, **Fixtures personalizados**, ejecución **Data-Driven** desde archivos JSON e integración continua con **GitHub Actions**.

---

## Alcance funcional cubierto

1. **Autenticación y Navegación:** Inicio de sesión con credenciales válidas mediante fixtures reutilizables (`tests/fixtures/saucedemo.fixture.ts`).
2. **Enlaces de Redes Sociales (`SauceDemoSocialTest.spec.ts`):**
   * Validación de los enlaces del footer hacia **X**, **Facebook** y **LinkedIn** (`href` y `target="_blank"`).
   * Verificación de apertura en pestaña nueva, comprobación de la URL destino y cierre controlado para regresar a SauceDemo sin depender de la disponibilidad o contenido de sitios externos.
3. **Carrito y Flujo de Checkout Data-Driven (`SauceDemoCheckoutTest.spec.ts`):**
   * Agregado y eliminación de productos en carrito e inventario.
   * Ejecución de múltiples escenarios de compra definidos en `data/saucedemo-checkout-scenarios.json` y validados mediante `utils/saucedemo/checkoutScenarioProvider.ts`.
   * Validación de productos en carrito, datos de envío, resumen del pedido (`subtotal`, `tax`, `total`) y mensaje de confirmación final.
4. **Integración Continua (`.github/workflows/playwright.yml`):**
   * Ejecución automática en cada **Pull Request** y `push` sobre `main` y `develop`.
   * Ejecución acotada a `tests/saucedemo` en Chromium y publicación del reporte HTML como artefacto aunque exista algún fallo.

---

## Estructura del proyecto

```text
├── .github/
│   └── workflows/
│       └── playwright.yml                    # Pipeline de CI en GitHub Actions
├── data/
│   ├── saucedemo-checkout-scenarios.json     # Escenarios de prueba para checkout
│   └── saucedemo-login-scenarios.json        # Escenarios de prueba para login
├── pages/
│   └── saucedemo/
│       ├── SauceCartPage.ts                  # Page Object del carrito
│       ├── SauceCheckoutComplete.ts          # Page Object de confirmación de orden
│       ├── SauceCheckoutInformationPage.ts   # Page Object de datos del comprador
│       ├── SauceCheckoutOverviewPage.ts      # Page Object de resumen e importes
│       ├── SauceInventoryPage.ts             # Page Object del catálogo/inventario
│       ├── SauceLoginPage.ts                 # Page Object de inicio de sesión
│       ├── SauceProductDetailPage.ts         # Page Object de detalle de producto
│       └── SauceSocialLinksPage.ts           # Page Object de enlaces sociales en footer
├── tests/
│   ├── fixtures/
│   │   └── saucedemo.fixture.ts              # Fixtures personalizados de SauceDemo
│   └── saucedemo/
│       ├── SauceDemoCheckoutTest.spec.ts     # Specs de carrito y checkout
│       └── SauceDemoSocialTest.spec.ts       # Specs de redes sociales
├── utils/
│   └── saucedemo/
│       ├── checkoutScenarioProvider.ts       # Lectura y validación de escenarios de checkout
│       └── loginScenarioProvider.ts          # Lectura y validación de escenarios de login
├── playwright.config.ts                      # Configuración global de Playwright
└── package.json
