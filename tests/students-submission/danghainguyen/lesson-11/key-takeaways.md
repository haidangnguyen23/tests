# Test API

## 1. API là gì?

**API** (*Application Programming Interface*) là cầu nối giúp các hệ thống/phần mềm giao tiếp với nhau.

Ví dụ: App dự báo thời tiết muốn lấy dữ liệu từ Trạm Khí Tượng thì cần gọi API từ hệ thống của Trạm Khí Tượng.

## 2. API dùng để làm gì?

API giúp các hệ thống khác nhau làm việc cùng nhau mà không cần biết chi tiết xử lý bên trong của nhau.

## 3. Client - Server

Trong mô hình web/app:

- **Client**: nơi gửi yêu cầu, ví dụ trình duyệt, app mobile.
- **Server**: nơi xử lý yêu cầu và trả kết quả.

Luồng cơ bản:

```mermaid
flowchart LR
    Client -->|Request| Server
    Server -->|Response| Client
```

## 4. Request gồm những gì?

Một request thường có:

| Thành phần | Ý nghĩa |
|---|---|
| URL | Địa chỉ API, ví dụ `https://google.com` |
| Method | Hành động muốn thực hiện |
| Headers | Thông tin bổ sung gửi kèm request |
| Body | Dữ liệu gửi lên server, thường dùng với `POST`, `PUT`, `PATCH` |

## 5. HTTP Method phổ biến

| Method | Mục đích |
|---|---|
| GET | Lấy dữ liệu |
| POST | Tạo mới dữ liệu |
| PUT | Cập nhật toàn bộ dữ liệu |
| PATCH | Cập nhật một phần dữ liệu |
| DELETE | Xóa dữ liệu |
| OPTIONS | Kiểm tra method được hỗ trợ |
| HEAD | Lấy thông tin header, không có body |

## 6. Response gồm những gì?

Response từ server thường có:

- **Status code**: trạng thái xử lý, ví dụ `200`, `404`, `500`.
- **Headers**: thông tin bổ sung.
- **Body**: dữ liệu trả về.

Nếu **status code lỗi**, request thường bị reject và không cần xử lý tiếp body.

## 7. Định dạng dữ liệu

API thường dùng các định dạng dữ liệu như:

- JSON
- JSON5
- HSON
- BSON

Trong đó, **JSON** là định dạng phổ biến nhất.

## 8. API Testing với Playwright

Playwright có thể kết hợp:

- Test giao diện người dùng (**UI Testing**)
- Test API (**API Testing**)

Điều này giúp kiểm tra hệ thống đầy đủ hơn từ phía giao diện đến dữ liệu.
Cú pháp:

`test(“name”, ({ request }) => {
// code here
});`

`const url = ‘https://material.playwrightvn.com/api/todo-app/v1/todos.php’;
request.get(url);`

`const url = ‘https://material.playwrightvn.com/api/todo-app/v1/todos.php’;
const response = await request.get(url);`

`
const url = ‘https://material.playwrightvn.com/api/todo-app/v1/todos.php’;
const response = await request.get(url);
const responseText = await response.text();
const responseJSON = await response.json();`
- response text: lấy ở dạng string
- response json: lấy ở dạng object

Đối với các luồng cần authentication: 2 bước
1. Đăng nhập với thông tin username, password → API trả ra token
2. Sử dụng token trong header để gọi các API phía sau.

Ví dụ:
- Gọi API /login → trả về token abc123....xyz
- Gọi API update user, đính kèm token abc123...xyz ở bước 1 vào header.
    - Nếu không có header này → lỗi