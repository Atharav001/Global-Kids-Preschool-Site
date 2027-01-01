<?php
/**
 * Mobile Navigation Drawer Sheet
 */
?>
<div class="mobile-menu-overlay" aria-hidden="true"></div>
<aside id="mobile-menu-drawer" class="mobile-menu-drawer" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e('Mobile Navigation', 'gk-theme'); ?>">
    <div class="mobile-menu-header">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <?php get_template_part('template-parts/icons/school-emblem'); ?>
            <span class="brand-title"><?php echo esc_html(gk_setting('school_name', 'Global Kids')); ?></span>
        </div>
        <button class="btn-menu-close btn-menu-toggle" type="button" aria-label="<?php esc_attr_e('Close menu', 'gk-theme'); ?>">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    </div>

    <nav class="mobile-nav-list" role="navigation">
        <?php get_template_part('template-parts/header/school-links', null, ['mobile' => true]); ?>
    </nav>

    <div class="mobile-menu-actions">
        <a href="<?php echo esc_url(home_url('/admissions/#visit')); ?>" class="btn btn-primary" style="width: 100%;">
            <?php esc_html_e('Book a visit', 'gk-theme'); ?>
        </a>
    </div>
</aside>
