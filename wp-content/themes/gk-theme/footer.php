</main><!-- #main-content -->

<?php
get_template_part('template-parts/footer/consent-banner');
get_template_part('template-parts/footer/site-footer');
?>

<!-- Native Accessible Lightbox Dialog -->
<dialog class="gk-lightbox" aria-label="<?php esc_attr_e('Image Lightbox', 'gk-theme'); ?>">
    <div class="lightbox-content">
        <button class="lightbox-close-btn" type="button" aria-label="<?php esc_attr_e('Close lightbox', 'gk-theme'); ?>">&times;</button>
        <img class="lightbox-img" draggable="false" alt="">
        <p class="lightbox-caption" aria-live="polite"></p>
        <div class="lightbox-controls" hidden>
            <button type="button" class="btn btn-secondary btn-sm" data-step="-1">← <?php esc_html_e('Previous', 'gk-theme'); ?></button>
            <button type="button" class="btn btn-secondary btn-sm" data-step="1"><?php esc_html_e('Next', 'gk-theme'); ?> →</button>
        </div>
    </div>
</dialog>

<?php wp_footer(); ?>
</body>
</html>
