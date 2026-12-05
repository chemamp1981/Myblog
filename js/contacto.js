const kontaktContainer = document.getElementById('kontakt-container');

fetch('./assets/data/datos.json')
    .then(response => response.json())
    .then(data => {
        data.kontakt.map((item) => {
            kontaktContainer.innerHTML +=
                `<div class="label-container">
                    <label>${item.label}</label>
                    <p>${item.profil}</p>
                </div>
                `
        })
    })


       
