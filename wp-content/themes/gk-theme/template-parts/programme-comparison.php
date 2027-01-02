<div class="table-scroll">
    <table class="data-table" aria-label="Compare programmes">
        <thead><tr><th>Programme</th><th>Age band</th><th>Timings</th><th>Educator ratio</th><th>Fees</th></tr></thead>
        <tbody>
            <?php foreach ($args['rows'] as $row) : ?>
                <tr>
                    <?php foreach (['title', 'age', 'hours', 'ratio', 'fees'] as $key) : ?>
                        <td><?php echo esc_html($row[$key] ?: ($key === 'fees' ? __('On request', 'gk-theme') : '—')); ?></td>
                    <?php endforeach; ?>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>
