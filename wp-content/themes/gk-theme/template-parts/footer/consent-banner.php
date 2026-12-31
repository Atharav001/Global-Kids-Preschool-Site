<?php
/**
 * Privacy Consent Banner Template Part (No tracking before consent)
 */
?>
<aside class="consent-banner hidden" aria-label="<?php esc_attr_e('Cookie & Analytics Consent', 'gk-theme'); ?>">
    <p>
        <?php esc_html_e('May we use analytics to see how families find our school?', 'gk-theme'); ?>
        <a href="<?php echo esc_url(home_url('/privacy-policy/')); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Privacy policy', 'gk-theme'); ?></a>.
    </p>
    <div class="consent-banner-actions">
        <button type="button" class="btn btn-primary btn-sm" data-consent-action="accept">
            <?php esc_html_e('Accept', 'gk-theme'); ?>
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-consent-action="decline">
            <?php esc_html_e('Decline', 'gk-theme'); ?>
        </button>
    </div>
</aside>
