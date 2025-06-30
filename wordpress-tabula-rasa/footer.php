    </div><!-- #content -->

    <!-- Footer -->
    <footer class="site-footer" role="contentinfo">
        <div class="container">
            <div class="footer-content">
                <!-- About Section -->
                <div class="footer-section">
                    <h3>Gabriele Balog Education</h3>
                    <p>Combattere il Brain Rot con scienza ed educazione. Metodologie validate, AI tutors autentici e strumenti pratici per l'educazione digitale moderna.</p>
                    <div class="footer-social">
                        <a href="#" class="social-link">🐦 Twitter</a>
                        <a href="#" class="social-link">📧 Email</a>
                        <a href="#" class="social-link">💼 LinkedIn</a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div class="footer-section">
                    <h3>Esplora</h3>
                    <ul>
                        <li><a href="<?php echo get_post_type_archive_link('osservatorio'); ?>">🔬 Osservatorio</a></li>
                        <li><a href="<?php echo get_post_type_archive_link('metodologie'); ?>">📚 Metodologie</a></li>
                        <li><a href="<?php echo get_post_type_archive_link('applicazioni'); ?>">💻 Applicazioni</a></li>
                        <li><a href="<?php echo get_post_type_archive_link('movimento'); ?>">🚀 Movimento</a></li>
                    </ul>
                </div>

                <!-- AI Tutors -->
                <div class="footer-section">
                    <h3>🤖 AI Tutors</h3>
                    <ul>
                        <li><a href="<?php echo get_post_type_archive_link('toolkit'); ?>">🌌 Cosmo - Matematica</a></li>
                        <li><a href="<?php echo get_post_type_archive_link('toolkit'); ?>">📚 Vera - Linguaggio</a></li>
                        <li><a href="/contatti">🎯 Consulenza AI Personalizzata</a></li>
                        <li><a href="/toolkit">🎮 Giochi Educativi</a></li>
                    </ul>
                </div>

                <!-- Resources -->
                <div class="footer-section">
                    <h3>Risorse</h3>
                    <ul>
                        <li><a href="/toolkit">🛠️ Toolkit Diagnostico</a></li>
                        <li><a href="/newsletter">📧 Newsletter Settimanale</a></li>
                        <li><a href="/privacy">🔒 Privacy Policy</a></li>
                        <li><a href="/contatti">📞 Contatti</a></li>
                    </ul>
                </div>
            </div>

            <!-- Footer Bottom -->
            <div class="footer-bottom">
                <div class="footer-copyright">
                    <p>&copy; <?php echo date('Y'); ?> Gabriele Balog Education. Tutti i diritti riservati.</p>
                    <p>🤖 Powered by Cosmo & Vera AI • 🧠 Anti-Brain Rot Technology</p>
                </div>
                
                <div class="footer-credits">
                    <p>🚀 Design moderno con AI tutors autentici</p>
                </div>
            </div>
        </div>
    </footer>

</div><!-- #page -->

<?php wp_footer(); ?>

<!-- Performance & Analytics -->
<script>
// Add any additional footer scripts here
if (typeof GabrieleEducation !== 'undefined') {
    console.log('🤖 Cosmo & Vera AI System Loaded Successfully');
}
</script>

</body>
</html>