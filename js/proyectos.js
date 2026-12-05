const projektContainer = document.getElementById('grid-2');

fetch('./assets/data/datos.json')
    .then(response => response.json())
    .then(data => {
        data.projekte.map((item) => {
            projektContainer.innerHTML +=

                `<a href="${item.linkGithub}" target="_blank">
                    <div class="projekt-container ${item.bild}">
                        <div class="profil">
                            <h3>${item.name}</h3>
                            <p>${item.profil}</p>
                            <small>${item.technologien}</small>
                        </div>
                  </div>
                </a>`
        })
    })


  /*  proyectoContainer.addEventListener("click", () =>{
        //enlace de la pagina que quieras
        window.location.href = ``
    
    });*/
