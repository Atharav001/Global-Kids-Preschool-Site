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
?>

<section class="home-hero">
    <div class="container home-hero-grid">
        <div class="home-hero-inner">
            <span class="eyebrow"><?php printf(esc_html__('Welcome to %s', 'gk-theme'), esc_html($school_name)); ?></span>
            <h1><?php esc_html_e('Little hands,', 'gk-theme'); ?><br><span><?php esc_html_e('big discoveries', 'gk-theme'); ?></span></h1>
            <p class="lead"><?php printf(esc_html__('In %1$s, %2$s, children sort shapes, turn storybook pages and make new friends through Montessori play.', 'gk-theme'), esc_html($area), esc_html($city)); ?></p>
            <div class="hero-actions">
                <a href="<?php echo esc_url(gk_phone_link()); ?>" class="btn btn-gold"><?php esc_html_e('Call us', 'gk-theme'); ?></a>
                <a href="<?php echo esc_url($wa_link); ?>" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer"><?php esc_html_e('WhatsApp', 'gk-theme'); ?></a>
            </div>
        </div>
        <div class="home-hero-media">
            <img src="<?php echo esc_url($assets_uri . '/images/hero-classroom.jpg'); ?>" alt="<?php esc_attr_e('Children learning together in the classroom', 'gk-theme'); ?>" fetchpriority="high">
        </div>
    </div>
    <div class="garden" data-pop="<?php echo esc_url($assets_uri . '/src/flower-pop.wav'); ?>"></div>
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

<!-- From the Principal's Desk Section -->
<section class="principals-desk-section">
    <div class="container">
        <div class="principals-grid reveal-item">
            <div class="principals-photo-frame">
                <img src="<?php echo esc_url($assets_uri . '/images/principal-welcome.jpg'); ?>" alt="<?php esc_attr_e('Dr. Priya Sundaram, Academic Director of Global Kids Preschool', 'gk-theme'); ?>">
                <span class="principals-badge"><?php esc_html_e('Academic Director & Founder', 'gk-theme'); ?></span>
            </div>
            <div class="principals-content">
                <div class="principals-quote-symbol">“</div>
                <span class="eyebrow" style="color: var(--blue);"><?php esc_html_e('From the Principal\'s Desk', 'gk-theme'); ?></span>
                <h2><?php esc_html_e('A Warm Welcome to Global Kids', 'gk-theme'); ?></h2>
                <div class="principals-subtitle"><?php esc_html_e('Nurturing Character, Kindness & Joyful Confidence Since 2014', 'gk-theme'); ?></div>
                <p>
                    <?php esc_html_e('At Global Kids, we believe early childhood is not a race to memorize facts or drill benchmarks. It is the sacred, magical window where a young child forms their fundamental relationship with the world—learning to trust their voice, express curiosity freely, and care for their friends.', 'gk-theme'); ?>
                </p>
                <p>
                    <?php esc_html_e('Every space on our campus is intentionally sculpted for little explorers: from child-height wooden Montessori shelves and gentle garden herb planters to our warm, patient educators who understand that learning blossoms through playful discovery.', 'gk-theme'); ?>
                </p>
                <p>
                    <?php esc_html_e('We welcome you to visit our campus, observe our classrooms in action, and partner with us in shaping your child\'s most formative early years.', 'gk-theme'); ?>
                </p>
                <div class="principals-signature-block">
                    <div class="principals-name-title">
                        <strong>Dr. Priya Sundaram, M.Ed.</strong>
                        <span><?php esc_html_e('Academic Director & Head of School · Global Kids Preschool', 'gk-theme'); ?></span><br>
                        <span style="font-size: 0.8rem; color: var(--blue); font-weight: 600;"><?php esc_html_e('Member, Early Childhood Association (ECA India & APER)', 'gk-theme'); ?></span>
                    </div>
                    <a href="<?php echo esc_url(home_url('/about/')); ?>" class="btn btn-secondary btn-sm"><?php esc_html_e('Read School Philosophy →', 'gk-theme'); ?></a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- School Notice Board & Events Calendar -->
<section class="school-notice-section">
    <div class="container">
        <header class="section-header text-center reveal-item">
            <span class="eyebrow"><?php esc_html_e('School Communications', 'gk-theme'); ?></span>
            <h2><?php esc_html_e('Notice Board & School Happenings', 'gk-theme'); ?></h2>
            <p><?php esc_html_e('Keep up with official announcements, academic circulars, and upcoming campus celebrations.', 'gk-theme'); ?></p>
        </header>

        <div class="notice-columns-grid reveal-item">
            <div class="notice-col-card">
                <div class="notice-col-header">
                    <h3>📢 <?php esc_html_e('Circulars & Announcements', 'gk-theme'); ?></h3>
                    <a href="<?php echo esc_url(home_url('/news/')); ?>" style="font-size: 0.8125rem; font-weight: 700; color: var(--blue); text-decoration: none;"><?php esc_html_e('View Archive →', 'gk-theme'); ?></a>
                </div>

                <div class="notice-item">
                    <div class="notice-date-badge">12 OCT<br><span style="font-size: 0.65rem;">2026</span></div>
                    <div class="notice-info">
                        <h4>
                            <a href="<?php echo esc_url(home_url('/admissions/')); ?>"><?php esc_html_e('Admissions 2025–26: Guidelines & Document Checklist', 'gk-theme'); ?></a>
                            <span class="notice-pill-new">NEW</span>
                        </h4>
                        <p><?php esc_html_e('Applications open for Toddlers, Nursery & KG batches. Limited seats per batch to preserve 1:8 ratio.', 'gk-theme'); ?></p>
                    </div>
                </div>

                <div class="notice-item">
                    <div class="notice-date-badge">05 OCT<br><span style="font-size: 0.65rem;">2026</span></div>
                    <div class="notice-info">
                        <h4><a href="<?php echo esc_url(home_url('/news/')); ?>"><?php esc_html_e('Parent Orientation & Phased Settling Schedule', 'gk-theme'); ?></a></h4>
                        <p><?php esc_html_e('Staggered 4-day orientation timetable for incoming parents to ensure tear-free settling transitions.', 'gk-theme'); ?></p>
                    </div>
                </div>
            </div>

            <div class="notice-col-card">
                <div class="notice-col-header">
                    <h3>📅 <?php esc_html_e('Upcoming School Events', 'gk-theme'); ?></h3>
                    <a href="<?php echo esc_url(home_url('/news/')); ?>" style="font-size: 0.8125rem; font-weight: 700; color: var(--blue); text-decoration: none;"><?php esc_html_e('Full Calendar →', 'gk-theme'); ?></a>
                </div>

                <div class="notice-item">
                    <div class="event-date-block">
                        <span class="event-day">25</span>
                        <span class="event-month">OCT</span>
                    </div>
                    <div class="notice-info">
                        <h4><?php esc_html_e('Grandparents\' Day & Story Circle', 'gk-theme'); ?></h4>
                        <p><?php esc_html_e('Time: 9:30 AM – 11:30 AM • An affectionate morning celebrating grandparents with puppet theater and clay art.', 'gk-theme'); ?></p>
                    </div>
                </div>

                <div class="notice-item">
                    <div class="event-date-block">
                        <span class="event-day">08</span>
                        <span class="event-month">NOV</span>
                    </div>
                    <div class="notice-info">
                        <h4><?php esc_html_e('Montessori Sensory Open Day & Workshop', 'gk-theme'); ?></h4>
                        <p><?php esc_html_e('Time: 10:00 AM – 1:00 PM • Prospective parents experience hands-on tactile materials alongside educators.', 'gk-theme'); ?></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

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
