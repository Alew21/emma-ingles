# Emma, tu profesora de inglés (iPhone)

Curso de 24 semanas, de A1 a B2, explicado en español por Emma. Una clase al día de lunes a sábado.

## Obtener el .ipa
Cada push a `main` lo compila en un Mac de GitHub (Actions, "Compilar IPA"). Queda en **Releases** como `Emma.ipa`, sin firmar.

## Instalar en el iPhone
1. En tu computador instala [Sideloadly](https://sideloadly.io) o [AltStore](https://altstore.io).
2. Conecta el iPhone por cable, arrastra `Emma.ipa` y firma con tu Apple ID.
3. En el iPhone: Ajustes, General, VPN y gestión de dispositivos, confía en tu Apple ID.
4. En iOS 16 o superior activa el Modo de desarrollador: Ajustes, Privacidad y seguridad.

Con un Apple ID gratuito la firma dura 7 días y hay que renovarla. Con una cuenta de desarrollador de Apple dura un año.

## Desarrollo
- `npm run web`: vista previa en el navegador (sin avisos).
- `npm run check`: revisa tipos, contenido del curso y cronograma.
- Contenido: `src/content/`. Clases: `src/lesson.ts`. Avisos: `src/notify.ts`. Voz y micrófono: `src/speech.ts`.
