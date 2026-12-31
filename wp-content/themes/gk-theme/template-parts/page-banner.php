<?php
/** Shared title and introduction for inner pages. */
$title = $args['title'] ?? get_the_title();
?>
<header class="page-banner">
    <div class="container">
        <?php gk_breadcrumbs(); ?>
        <h1><?php echo esc_html($title); ?></h1>
        <?php if (!empty($args['intro'])) : ?>
            <p><?php echo esc_html($args['intro']); ?></p>
        <?php endif; ?>
    </div>
</header>
