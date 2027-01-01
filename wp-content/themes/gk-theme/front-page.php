<?php
/** Front page. The school's approved featured photo takes priority. */
get_header();
$location = implode(' · ', array_filter([gk_setting('area'), gk_setting('city')]));
?>
<section class="morning">
    <div class="morning-copy">
        <p class="location"><?php echo esc_html($location); ?></p>
        <h1><?php esc_html_e('A first day', 'gk-theme'); ?><br><?php esc_html_e('at', 'gk-theme'); ?> <em><?php esc_html_e('school.', 'gk-theme'); ?></em></h1>
        <p><?php esc_html_e('Come in with your child. Meet the teacher, find a place for their bag and see what happens after you say goodbye.', 'gk-theme'); ?></p>
        <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions/#visit')); ?>"><?php esc_html_e('Plan a visit →', 'gk-theme'); ?></a>
    </div>
    <?php if (has_post_thumbnail()) : ?>
        <?php the_post_thumbnail('full', ['fetchpriority' => 'high', 'loading' => false]); ?>
    <?php else : ?>
        <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/morning.svg'); ?>" alt="" width="840" height="680" fetchpriority="high">
    <?php endif; ?>
</section>
<section class="container journal">
    <h2><?php esc_html_e('Who will look after my child?', 'gk-theme'); ?></h2>
    <div>
        <p><?php esc_html_e('Start with the person who’ll greet your child at the door. Tell the teacher what helps at home, whether it’s a familiar song or a few minutes with a book.', 'gk-theme'); ?></p>
        <p><?php esc_html_e('Before you leave, agree on how you’ll hear about the morning and who to contact if plans change.', 'gk-theme'); ?></p>
        <a href="<?php echo esc_url(home_url('/about/')); ?>"><?php esc_html_e('Meeting the teachers →', 'gk-theme'); ?></a>
    </div>
</section>
<section class="container journal">
    <h2><?php esc_html_e('From a pile of blocks to a bridge', 'gk-theme'); ?></h2>
    <div>
        <p><?php esc_html_e('Two blocks stand upright. A third goes across the top. Can a toy bus fit underneath? What would make the bridge taller?', 'gk-theme'); ?></p>
        <p><?php esc_html_e('A question like that gives children a reason to count, compare sizes and try again when the bridge falls.', 'gk-theme'); ?></p>
        <a href="<?php echo esc_url(home_url('/programmes/')); ?>"><?php esc_html_e('Explore the age groups →', 'gk-theme'); ?></a>
    </div>
</section>
<?php get_footer();
