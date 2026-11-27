// Official brand colours. Change here, then rebuild the stylesheet (see README.md).
module.exports = {
  content: ['./*.html', './assets/site.js'],
  theme: { extend: {
    colors: { navy: '#041B47', royal: '#042352', gold: '#FAC538', light: '#FFE18A', sky: '#92CCF9', cloud: '#F5F7FA', ink: '#040D22' },
    fontFamily: { sans: ['Body', 'system-ui', 'sans-serif'], display: ['Display', 'Georgia', 'serif'] }
  } }
};
