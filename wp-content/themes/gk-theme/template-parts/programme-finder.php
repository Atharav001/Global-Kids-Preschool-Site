<?php
/** Programme finder for the homepage. */
$programmes = $args['programmes'] ?? [];
if (!$programmes) {
    return;
}

$initial = $programmes[0]->ID;
$options = [];
foreach ($programmes as $programme) {
    $id = $programme->ID;
    $title = get_the_title($id);
    $age = implode(' – ', array_filter([
        get_post_meta($id, '_gk_age_from', true),
        get_post_meta($id, '_gk_age_to', true),
    ], 'strlen'));
    $hours = get_post_meta($id, '_gk_timings', true);
    if (strpos($programme->post_name, 'playgroup') !== false) {
        $initial = $id;
    }
    $options[$id] = [
        'title' => $title,
        'age' => $age,
        'hours' => $hours,
        'ratio' => get_post_meta($id, '_gk_ratio', true),
        'label' => $age && strpos($programme->post_name, 'care') === false ? $age : $title,
        'info' => implode(' · ', array_filter([$age, $hours])),
    ];
}
?>
<section class="container programme-finder" aria-labelledby="choose-programme">
    <h2 id="choose-programme"><?php esc_html_e('Choose your programme', 'gk-theme'); ?></h2>
    <p><?php esc_html_e('Choose an age at joining or a care option.', 'gk-theme'); ?></p>
    <div class="finder-choices" role="group" aria-label="<?php esc_attr_e('Age at joining or care option', 'gk-theme'); ?>" hidden>
        <?php foreach ($options as $id => $option) : ?>
            <button type="button" aria-pressed="<?php echo $initial === $id ? 'true' : 'false'; ?>" aria-controls="finder-<?php echo absint($id); ?>"><?php echo esc_html($option['label']); ?></button>
        <?php endforeach; ?>
    </div>
    <div aria-live="polite" aria-atomic="true">
        <?php foreach ($options as $id => $option) : ?>
            <div class="finder-result" id="finder-<?php echo absint($id); ?>" <?php if ($initial !== $id) echo 'hidden'; ?>>
                <?php echo get_the_post_thumbnail($id, 'gk-card', ['loading' => 'lazy']); ?>
                <div>
                    <h3><?php echo esc_html($option['title']); ?></h3>
                    <?php if ($option['info']) : ?>
                        <p class="finder-hours"><?php echo esc_html($option['info']); ?></p>
                    <?php endif; ?>
                    <p><?php echo esc_html(get_the_excerpt($id)); ?></p>
                    <div class="finder-actions">
                        <a class="btn btn-primary" href="<?php echo esc_url(get_permalink($id)); ?>"><?php esc_html_e('Explore programme →', 'gk-theme'); ?></a>
                        <?php if (gk_setting('whatsapp_e164')) : ?>
                            <a href="<?php echo esc_url(gk_whatsapp_link(sprintf(__('Hello! Could I arrange a visit for %s?', 'gk-theme'), $option['title']))); ?>"><?php esc_html_e('Ask on WhatsApp', 'gk-theme'); ?></a>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
    <details class="finder-compare">
        <summary><?php esc_html_e('Compare ages, timings and ratios', 'gk-theme'); ?></summary>
        <?php get_template_part('template-parts/programme-comparison', null, ['rows' => $options]); ?>
    </details>
    <p class="finder-note">
        <a href="<?php echo esc_url(get_post_type_archive_link('gk_programme')); ?>"><?php esc_html_e('Compare all programmes →', 'gk-theme'); ?></a>
    </p>
</section>
