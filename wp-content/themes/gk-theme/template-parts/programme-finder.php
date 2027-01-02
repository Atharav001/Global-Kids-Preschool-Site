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
    <p class="finder-note"><?php esc_html_e('The school can confirm eligibility for your start date.', 'gk-theme'); ?>
        <a href="<?php echo esc_url(get_post_type_archive_link('gk_programme')); ?>"><?php esc_html_e('Compare all programmes →', 'gk-theme'); ?></a>
    </p>
</section>

<section class="programme-directory" aria-labelledby="pioneers">
    <div class="container">
        <h2 id="pioneers"><?php esc_html_e('We are pioneers in', 'gk-theme'); ?></h2>
        <ul class="programme-list">
            <?php foreach ($options as $id => $item) : ?>
                <li>
                    <h3><?php echo esc_html($item['title']); ?></h3>
                    <?php foreach (['age' => __('Age group', 'gk-theme'), 'ratio' => __('Teacher–child ratio', 'gk-theme'), 'hours' => __('Timings', 'gk-theme')] as $key => $label) : ?>
                        <?php if ($item[$key]) : ?>
                            <span><small><?php echo esc_html($label); ?></small><?php echo esc_html($item[$key]); ?></span>
                        <?php endif; ?>
                    <?php endforeach; ?>
                    <a href="<?php echo esc_url(get_permalink($id)); ?>" aria-label="<?php echo esc_attr(sprintf(__('Details for %s', 'gk-theme'), $item['title'])); ?>"><?php esc_html_e('Details →', 'gk-theme'); ?></a>
                </li>
            <?php endforeach; ?>
        </ul>
        <a class="directory-link" href="#fees"><?php esc_html_e('View fee structure ↓', 'gk-theme'); ?></a>
    </div>
</section>
<section class="fee-panel" id="fees" aria-labelledby="fee-title">
    <div class="container">
        <div>
            <h2 id="fee-title"><?php esc_html_e('Fee structure', 'gk-theme'); ?></h2>
            <p><?php esc_html_e('Choose a programme to request a breakdown of tuition, registration and any additional charges.', 'gk-theme'); ?></p>
        </div>
        <div class="fee-enquiry">
            <label for="fee-programme"><?php esc_html_e('Programme', 'gk-theme'); ?></label>
            <select id="fee-programme" class="form-control">
                <?php foreach ($options as $id => $item) :
                    $fee = gk_setting('fee_mode') === 'show' ? get_post_meta($id, '_gk_fee_text', true) : '';
                    $message = sprintf(__('Please share the fee structure for %s.', 'gk-theme'), $item['title']);
                    $url = gk_setting('whatsapp_e164') ? gk_whatsapp_link($message) : home_url('/contact/');
                    ?>
                    <option data-fee="<?php echo esc_attr($fee); ?>" value="<?php echo esc_url($url); ?>"><?php echo esc_html($item['title']); ?></option>
                <?php endforeach; ?>
            </select>
            <p class="fee-value" aria-live="polite"></p>
            <a class="btn btn-primary" href="<?php echo esc_url(home_url('/contact/')); ?>"><?php esc_html_e('Request fee details', 'gk-theme'); ?></a>
        </div>
    </div>
</section>
