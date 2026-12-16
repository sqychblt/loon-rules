// Xiaodu 6.1.1 splash response filter. No logging or external requests.
(function () {
  try {
    var obj = JSON.parse($response.body);
    if (obj.status === 0 && obj.data && Array.isArray(obj.data.list)) {
      obj.data.list = [];
      obj.data.isSkip = true;
      $done({body: JSON.stringify(obj)});
    } else { $done({}); }
  } catch (_) { $done({}); }
})();
