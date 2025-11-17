import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      icon: '🔒',
      title: 'Sécurisé',
      description: 'Transactions protégées et données sécurisées',
    },
    {
      icon: '⚡',
      title: 'Rapide',
      description: 'Livraison express et service réactif',
    },
    {
      icon: '💎',
      title: 'Qualité',
      description: 'Produits vérifiés et vendeurs certifiés',
    },
    {
      icon: '🤝',
      title: 'Communauté',
      description: 'Une plateforme conviviale et bienveillante',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Pourquoi nous{' '}
            <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
              choisir ?
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une marketplace moderne qui met l'accent sur la sécurité, la qualité
            et l'expérience utilisateur
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              <motion.div
                className="text-5xl sm:text-6xl mb-4"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-3xl p-8 sm:p-12 text-center text-white"
        >
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Rejoignez notre communauté
          </h3>
          <p className="text-lg sm:text-xl mb-8 opacity-90">
            Des milliers d'acheteurs et vendeurs nous font déjà confiance
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-[#E60023] rounded-full font-bold text-lg shadow-lg hover:bg-gray-100 transition-colors"
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
