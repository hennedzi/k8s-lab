import http from 'k6/http';

export const options = { vus: 5, duration: '60s', noConnectionReuse: true };

export default function () {
  const res = http.get('http://localhost:8080');
  const host = res.body.split('\n').find((l) => l.startsWith('Hostname'));
  //console.log(host);
}
