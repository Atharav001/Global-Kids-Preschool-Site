<?php
/**
 * Site Header Template Part
 */

$school_name = gk_setting('school_name', 'Global Kids Preschool');
?>
<header class="site-header" role="banner">
    <div class="container header-inner">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="brand-logo" aria-label="<?php echo esc_attr($school_name); ?>">
            <?php get_template_part('template-parts/icons/school-emblem'); ?>
            <div class="brand-text">
                <span class="brand-title"><?php echo preg_replace('/ Preschool$/i', ' <span>Preschool</span>', esc_html($school_name)); ?></span>
            </div>
        </a>

        <div class="school-links">
            <span><?php echo esc_html(implode(', ', array_filter([gk_setting('area'), gk_setting('city')]))); ?></span>
            <?php if (wp_count_posts('gk_programme')->publish) : ?><a href="<?php echo esc_url(home_url('/#fees')); ?>">Fee structure</a><?php endif; ?>
            <a href="<?php echo esc_url(home_url('/admissions/#visit')); ?>">Book a visit →</a>
        </div>
        <nav class="nav-menu-desktop" role="navigation" aria-label="<?php esc_attr_e('Primary Navigation', 'gk-theme'); ?>">
            <a href="<?php echo esc_url(home_url('/')); ?>" class="nav-link" <?php if (is_front_page()) echo 'aria-current="page"'; ?>><?php esc_html_e('Home', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/about/')); ?>" class="nav-link"><?php esc_html_e('About', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/programmes/')); ?>" class="nav-link"><?php esc_html_e('Programmes', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/our-approach/')); ?>" class="nav-link"><?php esc_html_e('Our Approach', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/facilities-safety/')); ?>" class="nav-link"><?php esc_html_e('Facilities & Safety', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/admissions/')); ?>" class="nav-link"><?php esc_html_e('Admissions', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/gallery/')); ?>" class="nav-link"><?php esc_html_e('Gallery', 'gk-theme'); ?></a>
            <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="nav-link"><?php esc_html_e('Contact', 'gk-theme'); ?></a>
        </nav>

        <div class="header-cta-group">
            <button type="button" class="music-toggle" hidden aria-label="Background music" title="Play music" aria-pressed="false" data-track="<?php echo esc_url(get_template_directory_uri()); ?>/assets/src/playtime.mp3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 18V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/><path class="muted" d="M3 3l18 18"/></svg>
        </button>
            <button class="btn-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu-drawer" aria-label="<?php esc_attr_e('Toggle navigation menu', 'gk-theme'); ?>">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
        </div>
    </div>
</header>
