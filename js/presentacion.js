const vorlegenContainer = document.getElementById('vorlegen-container')
fetch('./assets/data/datos.json')
    .then(response => response.json())
    .then(data => {
        data.vorlegen.map((item) => {
            vorlegenContainer.innerHTML +=
            ` 
            <div class="vorlegen-item">
                <img class="img-kreis" src="assets/Png/Foto_Jose_Maria_Martinez.png" alt="profil foto" height="408" width="455">
                <div class="vorlegen-text">
                    <h3>${item.name}</h3>
                    <p>${item.profil}</p>
                    <small>${item.job}</small>
                </div>
            </div>

            <div class="icons">
                <a href="${item.linkedin}" target="_blank">
                    <img class="icon" src="assets/svg/linkedinIcono.svg" alt="icono linkedin" height="800" width="800">
                </a>
                <a href="${item.github}" target="_blank">
                    <img class="icon" src="assets/svg/githubIcono.svg" alt="icono github"   height="800" width="800">
                </a>
                <a href="${item.lebenslaufLink}" target="_blank">
                    <img class="icon" src="assets/svg/cvIcono.svg" alt="icono curriculum" height="800" width="800">
                </a>
                <a href="${item.diplom}" target="_blank">
                    <img class="icon" src="assets/svg/lehrer.svg" alt="icono diploma" height="16" width="16">
                </a>
                <a href="${item.weiterbildung}" target="_blank">
                    <img class="icon" src="assets/svg/diploma-scroll.svg" alt="icono weiterbildung" height="16" width="16">
                </a>
                <a href="${item.certifikat_01}" target="_blank">
                    <img class="icon" src="assets/svg/language.svg" alt="icono certificate" height="16" width="16">
                </a>
                <a href="${item.certifikat_02}" target="_blank">
                    <img class="icon" src="assets/svg/diploma.svg" alt="icono certificate" height="40" width="40">
                </a>
            </div>          
            `
        })
    })



d