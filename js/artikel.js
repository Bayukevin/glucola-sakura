document.addEventListener('DOMContentLoaded', function () {

    const zoomButtons = document.querySelectorAll('.article-zoom');

    const modal = document.getElementById('articleModal');
    const modalContent = document.getElementById('articleModalContent');
    const modalImage = document.getElementById('articleModalImage');
    const closeButton = document.getElementById('closeArticleModal');


    // ==========================================
    // OPEN MODAL
    // ==========================================
    function openArticleModal(imageSrc, imageAlt) {

        // Set image
        modalImage.src = imageSrc;
        modalImage.alt = imageAlt || 'Artikel';

        // Tampilkan modal
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        modal.setAttribute('aria-hidden', 'false');

        // Disable body scroll
        document.body.classList.add('overflow-hidden');


        // Animation
        requestAnimationFrame(function () {

            modalContent.classList.remove(
                'scale-95',
                'opacity-0'
            );

            modalContent.classList.add(
                'scale-100',
                'opacity-100'
            );

        });

    }


    // ==========================================
    // CLOSE MODAL
    // ==========================================
    function closeArticleModal() {

        modalContent.classList.remove(
            'scale-100',
            'opacity-100'
        );

        modalContent.classList.add(
            'scale-95',
            'opacity-0'
        );


        setTimeout(function () {

            modal.classList.add('hidden');
            modal.classList.remove('flex');

            modal.setAttribute('aria-hidden', 'true');

            modalImage.src = '';

            // Aktifkan kembali scroll
            document.body.classList.remove('overflow-hidden');

        }, 300);

    }


    // ==========================================
    // ZOOM BUTTON CLICK
    // ==========================================
    zoomButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const imageSrc = button.dataset.image;
            const imageAlt = button.dataset.alt;

            openArticleModal(
                imageSrc,
                imageAlt
            );

        });

    });


    // ==========================================
    // CLOSE BUTTON
    // ==========================================
    closeButton.addEventListener('click', function () {

        closeArticleModal();

    });


    // ==========================================
    // CLICK BACKDROP
    // ==========================================
    modal.addEventListener('click', function (event) {

        // Hanya tutup jika yang diklik adalah backdrop
        if (event.target === modal) {

            closeArticleModal();

        }

    });


    // ==========================================
    // ESC KEY
    // ==========================================
    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            !modal.classList.contains('hidden')
        ) {

            closeArticleModal();

        }

    });

});