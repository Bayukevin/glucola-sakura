document.addEventListener('DOMContentLoaded', function () {

    const languageToggle = document.getElementById('languageToggle');

    const indonesiaElements = document.querySelectorAll('.id');
    const englishElements = document.querySelectorAll('.en');

    // Default language
    let currentLanguage = 'id';


    // ==========================================
    // SET LANGUAGE
    // ==========================================
    function setLanguage(language) {

        if (language === 'id') {

            // Tampilkan Bahasa Indonesia
            indonesiaElements.forEach(function (element) {
                element.classList.remove('lang-hidden');
            });

            // Sembunyikan Bahasa Inggris
            englishElements.forEach(function (element) {
                element.classList.add('lang-hidden');
            });

            // Text button
            languageToggle.textContent = 'IND';

            // Update HTML lang
            document.documentElement.lang = 'id';

            currentLanguage = 'id';

        } else {

            // Sembunyikan Bahasa Indonesia
            indonesiaElements.forEach(function (element) {
                element.classList.add('lang-hidden');
            });

            // Tampilkan Bahasa Inggris
            englishElements.forEach(function (element) {
                element.classList.remove('lang-hidden');
            });

            // Text button
            languageToggle.textContent = 'ENG';

            // Update HTML lang
            document.documentElement.lang = 'en';

            currentLanguage = 'en';
        }

    }


    // ==========================================
    // DEFAULT
    // ==========================================
    setLanguage('id');


    // ==========================================
    // LANGUAGE BUTTON
    // ==========================================
    languageToggle.addEventListener('click', function () {

        if (currentLanguage === 'id') {

            setLanguage('en');

        } else {

            setLanguage('id');

        }

    });

});