</main><!-- #main-content -->

<?php
get_template_part('template-parts/footer/consent-banner');
get_template_part('template-parts/footer/site-footer');
?>

<!-- Native Accessible Lightbox Dialog -->
<dialog class="gk-lightbox" aria-label="<?php esc_attr_e('Image Lightbox', 'gk-theme'); ?>">
    <div class="lightbox-content">
        <button class="lightbox-close-btn" type="button" aria-label="<?php esc_attr_e('Close lightbox', 'gk-theme'); ?>">&times;</button>
        <img class="lightbox-img" src="" alt="">
        <p class="lightbox-caption"></p>
    </div>
</dialog>

<?php wp_footer(); ?>
</body>
</html>
