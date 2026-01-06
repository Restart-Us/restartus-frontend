module.exports = function loader({ src, width, quality }) {
    return `${process.env.NODE_ENV === 'production' ? 'https://app.restartus.org' : ''}${src}?w=${width}&q=${quality || 75}`;
};