

document.addEventListener('DOMContentLoaded', () =>{
    const themeAktuell = localStorage.getItem('theme') || 'light';
    const knopfTheme = document.getElementById('change-theme');
    const iconLight = document.getElementById('icon-light');
    const iconDark = document.getElementById('icon-dark');

    const aktuellIcon = (tema) => {
        if(tema === 'dark') {
            iconLight.style.display = 'inline';
            iconDark.style.display = 'none';
        }else{
            iconLight.style.display = 'none';
            iconDark.style.display = 'inline';
        }
    }

    document.body.classList.add(themeAktuell + '-theme');
    aktuellIcon(themeAktuell);

    knopfTheme.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        document.body.classList.toggle('dark-theme');

        const newTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        aktuellIcon(newTheme);
    })
})