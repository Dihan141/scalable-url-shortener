import http from "k6/http";
import { check, sleep } from "k6";
import { uuidv4 } from "k6/crypto";

// export const options = {
//   stages: [
//     { duration: "10s", target: 100 },
//     { duration: "20s", target: 1000 },
//     { duration: "20s", target: 2000 },
//     { duration: "10s", target: 100 },
//   ],
// };

// export const options = {
//   scenarios: {
//     steady_load: {
//       executor: "constant-arrival-rate",
//       rate: 600, // start low
//       timeUnit: "1s",
//       duration: "3m",
//       preAllocatedVUs: 200,
//       maxVUs: 500,
//     },
//   },
// };

export const options = {
  scenarios: {
    break_it: {
      executor: "constant-arrival-rate",
      rate: 200,
      timeUnit: "1s",
      duration: "30s",
      preAllocatedVUs: 500,
      maxVUs: 3000,
    },
  },
};

// export const options = {
//   scenarios: {
//     load_test: {
//       executor: "constant-arrival-rate",
//       rate: 10000, // requests per second
//       timeUnit: "1s",
//       duration: "30s",
//       preAllocatedVUs: 500,
//       maxVUs: 2000,
//     },
//   },
// };

// export const options = {
//   scenarios: {
//     ramping_load: {
//       executor: "ramping-arrival-rate",
//       timeUnit: "1s",
//       preAllocatedVUs: 300,
//       maxVUs: 3000,
//       stages: [
//         { duration: "2m", target: 300 }, // warm-up
//         { duration: "3m", target: 600 }, // normal load
//         { duration: "3m", target: 900 }, // stress
//         { duration: "3m", target: 1200 }, // high stress
//         { duration: "2m", target: 0 }, // cool down
//       ],
//     },
//   },
//   thresholds: {
//     http_req_failed: ["rate<0.05"], // <5% errors
//     http_req_duration: ["p(95)<1000"], // p95 < 1s
//   },
// };

export default function () {
  const userId = `user-${__VU}-${__ITER}`;

  const payload = JSON.stringify({
    url: `site-${Math.random().toString(36).slice(2)}.com`,
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
      Cookie: `cookieId=${userId}`,
    },
  };

  const createRes = http.post("http://localhost:5000/", payload, params);
  check(createRes, { "create OK": (r) => r.status < 400 });

  let code = null;
  if (createRes.status < 400) {
    try {
      code = JSON.parse(createRes.body).data.shortCode;
    } catch (_) {}
  }

  const listRes = http.get("http://localhost:5000/", params);
  check(listRes, { "list OK": (r) => r.status === 200 });

  // if (code) {
  //   const redirectRes = http.get(`http://localhost:5000/${code}`);
  //   check(redirectRes, {
  //     "redirect hit": (r) => r.status === 200 || r.status === 302,
  //   });
  // }

  // sleep(1);
}
