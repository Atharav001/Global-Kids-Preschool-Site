<?php
/**
 * Programmes Archive Template
 */

get_header();
get_template_part('template-parts/page-banner', null, [
    'title' => __('Programmes', 'gk-theme'),
    'intro' => __('Explore each group’s daily activities, timings and age range.', 'gk-theme'),
]);
?>
<section class="section">
    <div class="container">

        <div class="cards-grid">
            <?php if (have_posts()) : while (have_posts()) : the_post();
                $age_from = get_post_meta(get_the_ID(), '_gk_age_from', true);
                $age_to = get_post_meta(get_the_ID(), '_gk_age_to', true);
                ?>
                <a href="<?php the_permalink(); ?>" class="programme-card reveal-item">
                    <div class="programme-body">
                        <span class="programme-chip"><?php printf(esc_html__('%s – %s', 'gk-theme'), esc_html($age_from), esc_html($age_to)); ?></span>
                        <h2 class="programme-title" style="font-size: var(--fs-lg);"><?php the_title(); ?></h2>
                        <p class="programme-summary"><?php echo esc_html(get_the_excerpt()); ?></p>
                        <span class="programme-cta"><?php esc_html_e('Explore schedule & details →', 'gk-theme'); ?></span>
                    </div>
                </a>
            <?php endwhile; endif; ?>
        </div>
    </div>
</section>
<?php
get_footer();
