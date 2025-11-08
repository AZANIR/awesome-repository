type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
//Function with default parameter
function requestHttpDefault(method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET') {
  console.log(`HTTP method: ${method}`);
}
function requestHttp(method: HttpMethod) {
  console.log(`HTTP method: ${method}`);
}

// ✅ Правильно
requestHttp('GET');
requestHttp('POST');

// ❌ Помилка компіляції
requestHttp('CONNECT'); // Type '"CONNECT"' is not assignable to type 'HttpMethod'
