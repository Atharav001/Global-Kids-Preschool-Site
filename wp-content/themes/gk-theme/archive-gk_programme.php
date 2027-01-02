<?php
/**
 * Programmes Archive Template
 */

get_header();
get_template_part('template-parts/page-banner', null, [
    'title' => __('Programmes', 'gk-theme'),
    'intro' => __('Explore each group’s daily activities, timings and age range.', 'gk-theme'),
]);
$groups = get_posts([
    'post_type' => 'gk_programme', 'numberposts' => -1,
    'orderby' => 'menu_order title', 'order' => 'ASC',
]);
$rows = [];
foreach ($groups as $group) {
    $id = $group->ID;
    $rows[$id] = [
        'title' => get_the_title($id),
        'age' => implode(' – ', array_filter([
            get_post_meta($id, '_gk_age_from', true),
            get_post_meta($id, '_gk_age_to', true),
        ], 'strlen')),
        'hours' => get_post_meta($id, '_gk_timings', true),
        'ratio' => get_post_meta($id, '_gk_ratio', true),
        'fees' => gk_setting('fee_mode') === 'show' ? get_post_meta($id, '_gk_fee_text', true) : '',
    ];
}
if ($rows) : ?>
<section class="programme-directory container" aria-labelledby="pioneers">
    <h2 id="pioneers"><?php esc_html_e('We are pioneers in', 'gk-theme'); ?></h2>
    <ul class="programme-list">
        <?php foreach ($rows as $id => $row) : ?>
            <li>
                <h3><?php echo esc_html($row['title']); ?></h3>
                <?php if ($row['age'] || $row['ratio']) : ?>
                    <div class="programme-facts">
                        <?php if ($row['age']) : ?><span><?php echo esc_html($row['age']); ?></span><?php endif; ?>
                        <?php if ($row['ratio']) : ?><span><?php echo esc_html(sprintf(__('Ratio %s', 'gk-theme'), $row['ratio'])); ?></span><?php endif; ?>
                    </div>
                <?php endif; ?>
                <p><?php echo esc_html(wp_trim_words(get_the_excerpt($id), 22)); ?></p>
                <a href="<?php echo esc_url(get_permalink($id)); ?>" aria-label="<?php echo esc_attr(sprintf(__('Details for %s', 'gk-theme'), $row['title'])); ?>">View details →</a>
                <?php echo get_the_post_thumbnail($id, 'gk-card', ['alt' => '', 'loading' => 'lazy']); ?>
            </li>
        <?php endforeach; ?>
    </ul>
    <a href="<?php echo esc_url(home_url('/#fees')); ?>" class="btn btn-primary">View fee structure →</a>
</section>
<section class="section tint-sky">
    <div class="container">
        <h2><?php esc_html_e('Compare programmes', 'gk-theme'); ?></h2>
        <?php get_template_part('template-parts/programme-comparison', null, ['rows' => $rows]); ?>
    </div>
</section>
<?php else : ?>
    <p class="container"><a href="<?php echo esc_url(home_url('/contact/')); ?>">Contact the school about available programmes →</a></p>
<?php endif;
get_footer();
