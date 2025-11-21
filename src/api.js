import request from '@/utils/request';

export function fetchAData() {
//   setTimeout(function() {
//     return request({
//       url: 'https://api.github.com/users/woai3c?a=a'
//     });
//   }, 1000);
  return request({
      url: 'https://api.github.com/users/woai3c?a=a',
  })
}

export function fetchBData() {
//   setTimeout(function() {
//     return request({
//       url: 'https://api.github.com/users/woai3c?b=b'
//     });
//   }, 1000);
  return request({
      url: 'https://api.github.com/users/woai3c?b=b',
  })
}
