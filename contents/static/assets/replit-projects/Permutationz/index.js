function perm(str) {

  if (str.length === 0) return 0;
  if (str.length === 1) {
    return [str];
  }
  let result = [];
  for (let i = 0; i < str.length; i++) {
    // choose character i.
    let prefix = str.substr(i, 1);
    let newstr = str.substr(0, i) +
        str.substr(i + 1);
    let a = perm(newstr);
    a.forEach((v) => {
      result.push(prefix + v);
    });
  }
  return result;
}

/*
  in a string of N characters, choose one character
  to be first, then pass off the problem to a
  recursive issue of permutations of a string of
  N-1 characters.
  You do this N times.

  abcd
  abdc
  acbd
  acdb
*/

let cache = (function() {
  let data;
  function initImpl(x, y, v) {
    data = new Array(x);
    for (let i = 0; i < x; i++) {
      data[i] = new Array(y);
      for (let j = 0; j < y; j++) {
        data[i][j] = v;
      }
    }
  }

  function findImpl(x, y) {
    return data[x][y];
  }

  function addImpl(x, y, z) {
    data[x][y] = z;
  }

  return {
    init: initImpl,
    add: addImpl,
    find: findImpl
  };
})();

function LCS(P, Q, n, m) {
  const pp = P.substr(0, n);
  const qq = Q.substr(0, m);
  if (n === 0 || m === 0) return 0;

  const cached = cache.find(n, m);
  if (cached !== -1) return cached;

  let result;
  if (P[n - 1] === Q[m - 1]) {
    result = 1 + LCS(P, Q, n - 1, m - 1);
  } else {
    const a = LCS(P, Q, n - 1, m);
    const b = LCS(P, Q, n, m - 1);
    result = Math.max(a, b);
  }
  cache.add(n, m, result);
  return result;
}

function doLCS(P, Q) {
  cache.init(P.length+1, Q.length+1, -1);
  let d1 = new Date();
  const result = LCS(P, Q, P.length, Q.length);
  let d2 = new Date();
  console.log("milliseconds: " + (d2 - d1));
  return result;
}


