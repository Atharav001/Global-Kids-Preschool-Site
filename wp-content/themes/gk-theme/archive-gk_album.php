<?php
/**
 * Gallery Archive Template
 */

get_header();
get_template_part('template-parts/page-banner', null, [
    'title' => __('Photo Gallery', 'gk-theme'),
    'intro' => __('Explore everyday activities and celebrations at school.', 'gk-theme'),
]);
?>
<section class="section">
    <div class="container">

        <div class="cards-grid">
            <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
                <a href="<?php the_permalink(); ?>" class="programme-card reveal-item">
                    <?php if (has_post_thumbnail()) : ?>
                        <?php the_post_thumbnail('gk-card', ['class' => 'programme-media']); ?>
                    <?php endif; ?>
                    <div class="programme-body">
                        <h2 class="programme-title" style="font-size: var(--fs-lg);"><?php the_title(); ?></h2>
                        <span class="programme-cta"><?php esc_html_e('View photo album →', 'gk-theme'); ?></span>
                    </div>
                </a>
            <?php endwhile; endif; ?>
        </div>
    </div>
</section>
<?php
get_footer();
