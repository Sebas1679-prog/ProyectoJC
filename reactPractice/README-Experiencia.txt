📄 Backend – Proyecto Final.
Este proyecto utiliza Firebase como solución de Backend-as-a-Service (BaaS).
En lugar de desarrollar un backend tradicional con Node.js, Express o MongoDB, se implementó Firebase debido a que ofrece de forma integrada:
•	Autenticación
•	Base de datos / Storage
•	Reglas de seguridad
•	Infraestructura administrada
•	SDK listo para usar desde el frontend
Firebase funciona como el backend completo del proyecto, permitiendo gestionar usuarios, datos y archivos sin necesidad de construir APIs manuales ni manejar servidores propios.
________________________________________
🟦 Servicios de Firebase utilizados:
•	Firebase Authentication: registro, inicio de sesión y cierre de sesión.
•	Firebase Storage / Firestore (según corresponda) para almacenar datos o archivos.
•	Configuración y uso mediante el SDK oficial desde el frontend.
________________________________________
🟧 Experiencia técnica (Google Cloud & CORS).
Durante el desarrollo, la configuración de CORS en Google Cloud Storage representó un reto inesperado.
Fue la primera vez que trabajé con CORS para subir imágenes a Firebase, por lo que el proceso tomó aproximadamente 3 horas entre:
•	Ajustar el archivo JSON
•	Aplicar reglas
•	Esperar propagación
•	Ver errores misteriosos desaparecer mágicamente
Admito que jamás pensé que subir una imagen a Firebase requería configurar CORS.
Primera vez en mi vida… por eso tardé tanto.
PD: Si alguien va a repetir este proceso… suerte 😭🔥
________________________________________
🟥 Contexto del proyecto.
Se me dio la opción de presentar algo muy simple (HTML, CSS y JS básicos),
pero decidí hacer este proyecto completo por el reto que representaba y para aprender algo real.
No es un backend tradicional al 100%, sí…
pero funciona, es moderno, eficiente y cumple la función requerida.
Primera regla del programador:
“Si funciona, no lo toques.”
________________________________________
🟩 Conclusión.
Aunque no se creó un backend propio con Node o MongoDB, Firebase cubre por completo la capa backend de la aplicación, gestionando autenticación, almacenamiento y seguridad.
Esta arquitectura cumple con los requerimientos del proyecto a través de una solución profesional, funcional y mantenible.
PD1:
Los servicios Backend-as-a-Service (BaaS), como Firebase, se han vuelto una de las herramientas más comunes hoy en día, especialmente en proyectos escolares y prototipos académicos.
Su uso simplifica enormemente el trabajo, permite avanzar más rápido y evita la necesidad de construir un backend completo desde cero.
Sí, tienen ciertas limitaciones, especialmente en personalización avanzada o escalabilidad extrema, pero para los objetivos y alcance de este proyecto fueron más que suficientes.
Firebase permitió entregar una solución funcional, moderna y totalmente operativa dentro del tiempo disponible.

