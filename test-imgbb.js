const key = 'bc3734f8d231fb7335285067c9f3e16c';
const img = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAvMB9nOe5S8AAAAASUVORK5CYII=';
const body = new URLSearchParams();
body.append('key', key);
body.append('image', img);
(async () => {
  try {
    const res = await fetch('https://api.imgbb.com/1/upload', {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    const text = await res.text();
    console.log('status', res.status, 'ok', res.ok);
    console.log(text);
  } catch (error) {
    console.error(error);
  }
})();
