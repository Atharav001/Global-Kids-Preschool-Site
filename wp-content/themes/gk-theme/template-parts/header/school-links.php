<?php
/** Shared primary destinations for both navigation sizes. */
$links = [
    '' => __('Home', 'gk-theme'),
    'about' => __('About', 'gk-theme'),
    'programmes' => __('Programmes', 'gk-theme'),
    'admissions' => __('Admissions', 'gk-theme'),
    'facilities-safety' => __('Facilities', 'gk-theme'),
    'parent-corner' => __('Parents', 'gk-theme'),
    'news' => __('News', 'gk-theme'),
    'contact' => __('Contact', 'gk-theme'),
];
foreach ($links as $slug => $label) :
    $current = $slug ? is_page($slug) : is_front_page();
    $url = home_url($slug ? '/' . $slug . '/' : '/');
    ?>
    <a href="<?php echo esc_url($url); ?>" class="<?php echo !empty($args['mobile']) ? 'mobile-nav-link' : 'nav-link'; ?>" <?php if ($current) echo 'aria-current="page"'; ?>><?php echo esc_html($label); ?></a>
<?php endforeach; ?>
