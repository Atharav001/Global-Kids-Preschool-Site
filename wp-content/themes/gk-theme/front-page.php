<?php
/**
 * Front Page Template - Global Kids Preschool
 * Real School Layout inspired by premier institutions (DPS, Montfort, KLAY)
 */

get_header();

$school_name = gk_setting('school_name', get_bloginfo('name'));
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
<section class="container home-hero" aria-labelledby="welcome">
    <div class="welcome-board">
      <div class="welcome-copy">
        <p class="welcome-school"><?php echo esc_html($school_name); ?></p>
        <h1 id="welcome">Little hands.<br><span>Big ideas!</span></h1>
        <p class="welcome-note"><?php echo esc_html(gk_setting('announce_enabled') && gk_setting('announce_text') ? gk_setting('announce_text') : gk_setting('tagline')); ?></p>
        <a href="<?php echo esc_url(home_url('/admissions/#visit')); ?>" class="btn btn-gold">Book a visit <span aria-hidden="true">→</span></a>
      </div>
      <img class="welcome-photo" src="<?php echo esc_url($assets_uri); ?>/images/build-together.webp" alt="A teacher and two children building a colourful wooden castle" width="1024" height="768" fetchpriority="high">
    </div>
  </section>
  <?php get_template_part('template-parts/programme-finder'); ?>
  <section class="container school-day" aria-labelledby="school-day">
    <h2 id="school-day">A day at <?php echo esc_html($school_name); ?></h2>
    <div class="activity-row">
        <?php foreach ($scenes as $scene) : ?>
            <figure>
                <img src="<?php echo esc_url($assets_uri . '/images/' . $scene['photo'] . '-small.webp'); ?>" alt="<?php echo esc_attr($scene['alt']); ?>" loading="lazy" width="480" height="360">
                <figcaption>
                    <h3><?php echo esc_html($scene['title']); ?></h3>
                    <p><?php echo esc_html($scene['story']); ?></p>
                </figcaption>
            </figure>
        <?php endforeach; ?>
    </div>
  </section>

<?php
$figures = array_filter([
    'years_running' => gk_setting('years_running'),
    'children_taught' => gk_setting('children_taught'),
    'ratio_text' => gk_setting('ratio_text'),
]);
$labels = [
    'years_running' => __('Years of service', 'gk-theme'),
    'children_taught' => __('Children taught', 'gk-theme'),
    'ratio_text' => __('Class sizes', 'gk-theme'),
];
if ($figures || gk_has_rating()) :
?>
<div class="container">
    <div class="stat-strip reveal-item">
        <?php foreach ($figures as $key => $value) : ?>
            <div class="stat">
                <strong><?php echo esc_html($value); ?></strong>
                <span><?php echo esc_html($labels[$key]); ?></span>
            </div>
        <?php endforeach; ?>
        <?php if (gk_has_rating()) : ?>
            <a class="stat" href="<?php echo esc_url(gk_setting('google_review_url')); ?>">
                <strong><?php echo esc_html(gk_setting('google_rating')); ?> ★</strong>
                <span><?php printf(esc_html__('%s Google reviews', 'gk-theme'), esc_html(gk_setting('google_review_count'))); ?></span>
            </a>
        <?php endif; ?>
    </div>
</div>
<?php endif; ?>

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
            <h2><?php esc_html_e('Come and see our school', 'gk-theme'); ?></h2>
            <p><?php esc_html_e('Visit a classroom, meet our teachers and ask about your child’s first day.', 'gk-theme'); ?></p>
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
