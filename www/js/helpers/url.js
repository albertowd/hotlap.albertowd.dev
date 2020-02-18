function getUrl() {
  if ('file:' === location.protocol || 'localhost' === location.hostname || '127.0.0.1' === location.hostname) {
    return 'http://localhost:27016/api';
  } else {
    return 'http://albertowd.com.br:27016/api';
  }
}
