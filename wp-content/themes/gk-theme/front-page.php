<?php
/**
 * Front Page Template - Global Kids Preschool
 * Real School Layout inspired by premier institutions (DPS, Montfort, KLAY)
 */

get_header();

$school_name = gk_setting('school_name', 'Global Kids Preschool');
$area        = gk_setting('area', 'Annanagar West');
$city        = gk_setting('city', 'Chennai');
$phone       = gk_setting('phone_e164');
$wa_link     = gk_whatsapp_link();
$assets_uri  = get_template_directory_uri() . '/assets';

$scenes = [
    [
        'photo' => 'hero-classroom',
        'title' => __('Classroom', 'gk-theme'),
        'detail' => __('Shapes, colours and counting', 'gk-theme'),
        'alt' => __('Children sorting colourful wooden pieces at a classroom table', 'gk-theme'),
        'story' => sprintf(__('At %s, children explore shapes, colours and numbers with their hands. A tray of wooden pieces becomes a lesson in sorting and counting.', 'gk-theme'), $school_name),
    ],
    [
        'photo' => 'library-story',
        'title' => __('Story time', 'gk-theme'),
        'detail' => __('Listening and language', 'gk-theme'),
        'alt' => __('A teacher reading a picture book with children in the story corner', 'gk-theme'),
        'story' => __('In our story corner, children listen, spot details in the pictures and take turns guessing what happens next. Each new word has a story behind it.', 'gk-theme'),
    ],
    [
        'photo' => 'outdoor-play',
        'title' => __('Outdoor play', 'gk-theme'),
        'detail' => __('Movement and friendship', 'gk-theme'),
        'alt' => __('Children playing together in the outdoor play area', 'gk-theme'),
        'story' => __('Outside, children practise balancing, climbing and moving together. Waiting for a turn on the playground is part of learning to share.', 'gk-theme'),
    ],
];
?>
<section class="home-hero" aria-labelledby="welcome">
    <div class="hero-stage">
        <div class="container home-hero-grid">
            <div class="home-hero-inner">
                <p class="hero-location"><?php echo esc_html($area . ', ' . $city); ?></p>
                <h1 id="welcome"><?php esc_html_e('Where learning', 'gk-theme'); ?><br><span><?php esc_html_e('feels like play', 'gk-theme'); ?></span></h1>
                <p class="lead" aria-live="polite" aria-atomic="true"><?php echo esc_html($scenes[0]['story']); ?></p>
                <div class="hero-actions">
                    <a href="<?php echo esc_url(home_url('/admissions/#visit')); ?>" class="btn btn-gold"><?php esc_html_e('Book a school visit', 'gk-theme'); ?> →</a>
                    <a href="<?php echo esc_url($wa_link); ?>" class="btn tour-chat" target="_blank" rel="noopener noreferrer"><?php esc_html_e('WhatsApp', 'gk-theme'); ?></a>
                </div>
            </div>
            <div class="home-hero-media">
                <div class="tour-frame">
                    <img class="tour-photo" src="<?php echo esc_url($assets_uri . '/images/hero-classroom.webp'); ?>" alt="<?php echo esc_attr($scenes[0]['alt']); ?>" width="1376" height="768" fetchpriority="high">
                </div>
            </div>
        </div>
    </div>
    <div class="container tour-controls" hidden>
        <h2><?php esc_html_e('A peek inside', 'gk-theme'); ?></h2>
        <div class="tour-choices" role="group" aria-label="<?php esc_attr_e('Explore the school day', 'gk-theme'); ?>">
            <?php foreach ($scenes as $index => $scene) : ?>
                <button class="tour-choice" type="button" aria-pressed="<?php echo $index === 0 ? 'true' : 'false'; ?>"
                    data-alt="<?php echo esc_attr($scene['alt']); ?>" data-story="<?php echo esc_attr($scene['story']); ?>">
                    <img src="<?php echo esc_url($assets_uri . '/images/' . $scene['photo'] . '.webp'); ?>" alt="" width="84" height="68">
                    <span><?php echo esc_html($scene['title']); ?><small><?php echo esc_html($scene['detail']); ?></small></span>
                </button>
            <?php endforeach; ?>
        </div>
        <button class="tour-sound" type="button" aria-pressed="false" aria-label="<?php esc_attr_e('Tour sound effects', 'gk-theme'); ?>" data-audio="<?php echo esc_url($assets_uri . '/src/flower-pop.wav'); ?>"></button>
    </div>
</section>

<!-- Trust Strip Overlap -->
<div class="container trust-strip-wrapper" style="margin-top: 0; margin-bottom: 2rem;">
    <div class="trust-strip-card reveal-item">
        <div class="trust-item">
            <span class="trust-number"><?php echo esc_html(gk_setting('years_running', '12+')); ?></span>
            <span class="trust-label"><?php esc_html_e('Years of Early Learning Legacy', 'gk-theme'); ?></span>
        </div>
        <div class="trust-item">
            <span class="trust-number"><?php echo esc_html(gk_setting('children_taught', '1200+')); ?></span>
            <span class="trust-label"><?php esc_html_e('Happy Little Alumni', 'gk-theme'); ?></span>
        </div>
        <div class="trust-item">
            <span class="trust-number"><?php echo esc_html(gk_setting('ratio_text', '1:8')); ?></span>
            <span class="trust-label"><?php esc_html_e('Attentive Educator Ratio', 'gk-theme'); ?></span>
        </div>
        <?php if (gk_has_rating()): ?>
            <a class="trust-item" href="<?php echo esc_url(gk_setting('google_review_url')); ?>">
                <span class="trust-number"><?php echo esc_html(gk_setting('google_rating')); ?> ★</span>
                <span class="trust-label"><?php printf(esc_html__('%s Google reviews', 'gk-theme'), esc_html(gk_setting('google_review_count'))); ?></span>
            </a>
        <?php endif; ?>
    </div>
</div>

<section class="section school-intro">
    <div class="container split-grid">
        <div>
            <span class="eyebrow"><?php printf(esc_html__('About %s', 'gk-theme'), esc_html($school_name)); ?></span>
            <h2><?php esc_html_e('A familiar face at the classroom door', 'gk-theme'); ?></h2>
            <p><?php esc_html_e('Starting preschool is a big change for a family. Our teachers help children settle in with familiar routines, from a morning circle to a story before goodbye.', 'gk-theme'); ?></p>
            <p><?php esc_html_e('When you visit, bring your questions about your child’s first days. Meet the team and see how we combine Montessori activities with play.', 'gk-theme'); ?></p>
            <a href="<?php echo esc_url(home_url('/about/')); ?>" class="btn btn-secondary"><?php esc_html_e('About our school', 'gk-theme'); ?></a>
        </div>
        <div class="split-media">
            <img src="<?php echo esc_url($assets_uri . '/images/principal-welcome.webp'); ?>" alt="<?php esc_attr_e('Head of school in the classroom', 'gk-theme'); ?>" width="1200" height="896" loading="lazy">
        </div>
    </div>
</section>

<?php
$notices = get_posts(['numberposts' => 3, 'post_status' => 'publish', 'has_password' => false]);
if ($notices) :
    ?>
    <section class="section school-notice-section">
        <div class="container">
            <h2><?php esc_html_e('School notices and events', 'gk-theme'); ?></h2>
            <?php foreach ($notices as $notice) : ?>
                <article class="notice-item">
                    <time class="notice-date-badge" datetime="<?php echo esc_attr(get_the_date('c', $notice)); ?>"><?php echo esc_html(get_the_date('', $notice)); ?></time>
                    <div class="notice-info">
                        <h3><a href="<?php echo esc_url(get_permalink($notice)); ?>"><?php echo esc_html(get_the_title($notice)); ?></a></h3>
                        <p><?php echo esc_html(get_the_excerpt($notice)); ?></p>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </section>
<?php endif; ?>

<!-- Direct School Tour Action Banner -->
<section class="section" style="padding-top: 0; padding-bottom: 2rem;">
    <div class="container">
        <div class="school-action-banner reveal-item">
            <h2><?php esc_html_e('Experience the Warmth of Our Campus in Person', 'gk-theme'); ?></h2>
            <p><?php esc_html_e('Walk through our naturally lit classrooms, open sensory gardens, and meet our passionate educators.', 'gk-theme'); ?></p>
            <div class="school-action-buttons">
                <a href="<?php echo esc_url(home_url('/admissions/#visit')); ?>" class="btn btn-primary" style="background: var(--sun); color: var(--on-sun);"><?php esc_html_e('Book a Campus Tour', 'gk-theme'); ?></a>
                <a href="<?php echo esc_url($wa_link); ?>" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Chat on WhatsApp', 'gk-theme'); ?></a>
                <a href="tel:<?php echo esc_attr($phone); ?>" class="btn btn-secondary" style="color: #FFFFFF; border-color: rgba(255,255,255,0.4);"><?php printf(esc_html__('Call Admissions: %s', 'gk-theme'), esc_html(gk_setting('phone_display'))); ?></a>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
