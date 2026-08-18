
document.addEventListener('DOMContentLoaded', function () {

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {

        const button = item.querySelector('.faq-toggle');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        button.addEventListener('click', function () {

            const isOpen =
                button.getAttribute('aria-expanded') === 'true';


            // =====================================
            // TUTUP SEMUA FAQ
            // =====================================
            faqItems.forEach(function (otherItem) {

                const otherButton =
                    otherItem.querySelector('.faq-toggle');

                const otherAnswer =
                    otherItem.querySelector('.faq-answer');

                const otherIcon =
                    otherItem.querySelector('.faq-icon');


                otherButton.setAttribute(
                    'aria-expanded',
                    'false'
                );

                otherAnswer.style.gridTemplateRows = '0fr';

                otherIcon.classList.remove('rotate-180');

            });


            // =====================================
            // BUKA FAQ YANG DIKLIK
            // =====================================
            if (!isOpen) {

                button.setAttribute(
                    'aria-expanded',
                    'true'
                );

                answer.style.gridTemplateRows = '1fr';

                icon.classList.add('rotate-180');

            }

        });

    });

});