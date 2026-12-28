# Servicio de cuentas de Resonancia

Backend separado para el alojamiento gratuito de Netlify. La página pública permanece en GitHub Pages. No requiere email ni teléfono. Registra nombre, hash scrypt de contraseña, hash del código de recuperación, sesión con token aleatorio y copia de partida. Las migraciones se aplican durante el despliegue.

Desplegar la rama cuentas-online-backend con configuración raíz netlify.toml. La función está en /api/accounts. No publicar cambios del frontend antes de verificar el servicio. No conectar a una cuenta de pago. El plan Free tiene límites y la función puede suspenderse al agotarse créditos.
