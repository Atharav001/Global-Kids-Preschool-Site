<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <link rel="preload" href="<?php echo esc_url(get_template_directory_uri()); ?>/assets/src/fonts/fredoka.woff2" as="font" type="font/woff2" crossorigin>
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#main-content"><?php esc_html_e('Skip to main content', 'gk-theme'); ?></a>

<?php
if (is_page('admissions') && gk_setting('announce_enabled')) {
    get_template_part('template-parts/header/announcement-bar');
}
get_template_part('template-parts/header/site-header');
get_template_part('template-parts/header/mobile-menu');
?>

<main id="main-content" tabindex="-1">
