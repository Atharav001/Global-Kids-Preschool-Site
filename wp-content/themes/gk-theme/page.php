<?php
/**
 * Generic Page Template
 */

get_header();
get_template_part('template-parts/page-banner');
?>
<section class="section">
    <div class="container container-narrow">
        <?php while (have_posts()) : the_post(); ?>
            <article class="reveal-item" style="line-height: var(--lh-body); font-size: var(--fs-base);">
                <?php the_content(); ?>
            </article>
        <?php endwhile; ?>
    </div>
</section>
<?php
get_footer();
