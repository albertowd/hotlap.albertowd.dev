function getUrl() {
  if ('file:' === location.protocol || ['127.0.0.1', 'hotlap.localhost', 'localhost'].includes(location.hostname)) {
    return 'http://localhost:27016/api';
  } else {
    return 'http://hotlap.albertowd.com.br:27016/api';
  }
}
