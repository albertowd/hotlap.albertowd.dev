const DEBUG = true;

function getUrl() {
    if (!DEBUG) {
        return 'http://albertowd.com.br:27016';
    } else {
        return 'http://localhost:27016';
    }
}