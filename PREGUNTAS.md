1.	¿Que es una API REST y que diferencia hay entre los metodos GET, POST, PUT y DELETE?

    Una API REST permite que dos programas se comuniquen por HTTP usando rutas que representan recursos, como `/api/libros`(Con el uso de URIs). GET consulta datos, POST crea registros, PUT actualiza uno existente y DELETE lo elimina.

2.	¿Que es un middleware en Express? Da un ejemplo de uno que hayas usado en la practica.

    Es una funcion que se ejecuta entre la peticion y la respuesta. Use `logger.js`, que muestra en la consola el metodo y la ruta de cada peticion, y `errorHandler.js`, que devuelve los errores en formato JSON.

3.	¿Por que usamos .env y por que no debe subirse a GitHub?

    Para separar la configuracion del proyecto del codigo. En esta practica guarda el puerto y el nombre de la base de datos. No debe subirse a GitHub porque puede contener contraseñas o claves privadas de autenticacion.

4.	¿Que diferencia hay entre los codigos 400, 404 y 409? ¿En que caso de tu API usaste cada uno?

    400 significa que los datos enviados son incorrectos, 404 que el recurso no existe y 409 que hay un conflicto con los datos actuales. Use 400 al crear un libro sin autor, 404 al buscar un libro inexistente y 409 al repetir un ISBN o prestar un libro no disponible.

5.	¿Que es una llave foranea y que problema resuelve en la relacion libros-prestamos?

    Es un campo que hace referencia a un registro de otra tabla. En `prestamos`, `libro_id` apunta al `id` de `libros`. Evita registrar prestamos de libros que no existen y eliminar libros que tienen prestamos registrados.

6.	¿Que ventajas tiene separar el codigo en rutas, controladores y modelos?

    El codigo queda mas ordenado y es mas facil de corregir. Las rutas reciben la peticion, los controladores validan y deciden, y los modelos consultan la base de datos. Asi puedo cambiar una parte sin tener la necesidad de actualizar las demas.

7.	¿Que es una inyeccion SQL y como la evitaste (por ejemplo, con consultas parametrizadas)?

    Es un ataque en el que alguien envia codigo SQL dentro de un dato para ver o modificar la base de datos. Lo evite con consultas parametrizadas: uso `?` en lugar de unir textos, como en `SELECT * FROM libros WHERE id = ?`.

8.	¿Que diferencia hay entre git commit, git push y un Pull Request?

    `git commit` guarda los cambios en mi computadora, `git push` los sube a GitHub y un Pull Request solicita unir una rama con otra, por ejemplo `feature/prestamos` con `main`, para revisar los cambios antes de integrarlos.

9.	¿Que dificultad fue la mas grande de la practica y como la resolviste?

    La parte de prestamos, porque habia que validar en el orden correcto: primero los datos, despues que el libro exista y al final que este disponible. Adicionalmente la realizacion de los TODOs me costro trabajo por la inexperiencia en JavaScript, se resolvio la inexperiencia en java script con apoyo de la IA y las validaciones probando cada caso en postman.

10.	Si esta API fuera a produccion, ¿que le faltaria? (Piensa en autenticacion, pruebas automaticas, despliegue, limites de peticiones, etc.)

    Le faltaria autenticacion de usuarios, validaciones mas completas, limite de peticiones, protocolos de seguridad y handshake robustos, pruebas automaticas en cada cambio, respaldos de la base de datos en manejadores robustos.
