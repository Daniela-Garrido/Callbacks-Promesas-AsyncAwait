
// Datos  del usuario
        const usuario = {
            nombre: "Daniela Garrido",
            correo: "d.garrido@example.com",
            ciudad: "Valparaíso"
        };

        //  Callbacks
        function obtenerUsuarioCallback(callback) {
            console.log("Callback: Iniciando consulta...");
            setTimeout(() => {
                console.log("Callback: Datos recibidos después de 2 segundos");
                callback(null, usuario);
            }, 2000);
        }
        
        //Cuando se hace clic en el botón, muestra "Consultando datos..." y luego los datos del usuario o un error.
        document.getElementById('callbackBtn').addEventListener('click', () => {
            const resultDiv = document.getElementById('callbackResult');
            resultDiv.innerHTML = '<span class="loading">Consultando datos...</span>';
            
            obtenerUsuarioCallback((error, usuario) => {
                if (error) {
                    resultDiv.innerHTML = `<span class="error">Error: ${error}</span>`;
                } else {
                    resultDiv.innerHTML = `
                        <div class="user-info success">
                            <strong>Nombre:</strong> ${usuario.nombre}
                            <strong>Correo:</strong> ${usuario.correo}
                        </div>
                    `;
                }
            });
        });

        // Promesas
        function obtenerUsuarioPromesa() {
            console.log("Promesa: Creando promesa...");
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    console.log("Promesa: Datos recibidos después de 2 segundos");
                    resolve(usuario);
                    // reject("Error simulado en la promesa");
                }, 2000);
            });
        }

        document.getElementById('promiseBtn').addEventListener('click', () => {
            const resultDiv = document.getElementById('promiseResult');
            resultDiv.innerHTML = '<span class="loading">Consultando datos...</span>';
            
            obtenerUsuarioPromesa()
                .then(usuario => {
                    resultDiv.innerHTML = `
                        <div class="user-info success">
                            <strong>Nombre:</strong> ${usuario.nombre}
                            <strong>Ciudad:</strong> ${usuario.ciudad}
                        </div>
                    `;
                })
                .catch(error => {
                    resultDiv.innerHTML = `<span class="error">Error: ${error}</span>`;
                });
        });

        // Uso de Async/Await
        async function obtenerUsuarioAsync() {
            console.log("Async/Await: Iniciando función async...");
            try {
                const usuario = await obtenerUsuarioPromesa();
                console.log("Async/Await: Datos recibidos después de 2 segundos");
                return usuario;
            } catch (error) {
                throw error;
            }
        }

        document.getElementById('asyncBtn').addEventListener('click', async () => {
            const resultDiv = document.getElementById('asyncResult');
            resultDiv.innerHTML = '<span class="loading">Consultando datos...</span>';
            
            try {
                const usuario = await obtenerUsuarioAsync();
                resultDiv.innerHTML = `
                    <div class="user-info success">
                        <strong>Nombre:</strong> ${usuario.nombre}
                        <strong>Correo:</strong> ${usuario.correo}
                        <strong>Ciudad:</strong> ${usuario.ciudad}
                    </div>
                `;
            } catch (error) {
                resultDiv.innerHTML = `<span class="error">Error: ${error}</span>`;
            }
        });