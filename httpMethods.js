// @ts-check
'use strict';

name = 'Leonid'; // ❌ у strict mode: ReferenceError

function test(a, a) { } // ❌ у strict mode


/**
 * @param {'GET'|'POST'|'PATCH'|'PUT'|'DELETE'} method
 */
function requestHttp(method) {
  console.log(`HTTP method: ${method}`);
}

requestHttp('GET');   // ✅
requestHttp('PATCH'); // ✅
requestHttp('CONNECT'); // ⚠️ VS Code підсвітить як помилку
